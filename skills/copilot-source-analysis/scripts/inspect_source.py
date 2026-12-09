"""Report structural evidence from one local Excel or Word file as JSON."""

import argparse
from collections import Counter, defaultdict
from datetime import date, time, timedelta
import json
from pathlib import Path
import re
from zipfile import BadZipFile, ZipFile

MAX_INPUT_BYTES = 20 * 1024**2
MAX_EXPANDED_BYTES = 40 * 1024**2
MAX_WORKSHEETS = 8
MAX_WORD_BLOCKS = 250
DEFAULT_RANGE = "A1:AN40"
CELL_OR_RANGE = re.compile(r"[A-Z]{1,3}[1-9][0-9]{0,6}(?::[A-Z]{1,3}[1-9][0-9]{0,6})?")


class InspectionError(ValueError):
    """An input or limit problem with a message safe to return to the requester."""


def check_package(path):
    if not path.is_file():
        raise InspectionError("The input is not a readable local file.")
    if path.stat().st_size > MAX_INPUT_BYTES:
        raise InspectionError("The input exceeds the 20 MiB size limit.")
    with ZipFile(path) as archive:
        members = archive.infolist()
        if sum(item.file_size for item in members) > MAX_EXPANDED_BYTES:
            raise InspectionError("The input exceeds the 40 MiB expanded size limit.")
        if any(item.flag_bits & 1 for item in members):
            raise InspectionError("The package contains encrypted entries.")


def bounded_range(value, max_rows):
    from openpyxl.utils.cell import range_boundaries

    if not CELL_OR_RANGE.fullmatch(value.upper()):
        raise InspectionError("Use a cell or rectangular A1 range, such as A4:E4.")
    left, top, right, bottom = range_boundaries(value.upper())
    if not (left <= right <= 16384 and top <= bottom <= 1048576):
        raise InspectionError("The range is reversed or outside Excel's grid.")
    if bottom - top + 1 > max_rows or right - left + 1 > 80:
        raise InspectionError(f"The range may cover up to {max_rows} rows and 80 columns.")
    return left, top, right, bottom


def cell_type(cell):
    if cell.value is None:
        return "blank"
    return {
        "s": "text", "inlineStr": "text", "n": "number", "b": "boolean",
        "d": "date_or_time", "f": "formula", "e": "error",
    }.get(cell.data_type, "other")


def header_cell(cell):
    kind = cell_type(cell)
    value = cell.value
    if isinstance(value, (date, time)):
        value = value.isoformat()
    elif isinstance(value, timedelta):
        value = str(value)
    if kind in {"formula", "error", "other"}:
        value = None
    truncated = isinstance(value, str) and len(value) > 240
    return {
        "address": cell.coordinate,
        "type": kind,
        "stored_value": value[:240] if truncated else value,
        "stored_value_truncated": truncated,
        "number_format": cell.number_format,
    }


def inspect_sheet(sheet, bounds, header_bounds):
    from openpyxl.utils import get_column_letter

    reported_extent = sheet.calculate_dimension()
    left, top, right, bottom = bounds
    right = min(right, sheet.max_column)
    bottom = min(bottom, sheet.max_row)
    types_by_column = defaultdict(Counter)
    zero_counts = Counter()
    leading_zero_counts = Counter()
    header_candidates = []
    formula_locations = []
    formula_count = 0
    window = None

    if left <= right and top <= bottom:
        window = f"{get_column_letter(left)}{top}:{get_column_letter(right)}{bottom}"
        for row_number, row in enumerate(
            sheet.iter_rows(min_row=top, max_row=bottom, min_col=left, max_col=right), top
        ):
            populated_types = []
            for column, cell in enumerate(row, left):
                kind = cell_type(cell)
                if kind == "blank":
                    continue
                populated_types.append(kind)
                types_by_column[column][kind] += 1
                if kind == "formula":
                    formula_count += 1
                    if len(formula_locations) < 30:
                        formula_locations.append(cell.coordinate)
                elif kind == "number" and cell.value == 0:
                    zero_counts[column] += 1
                elif kind == "text" and re.fullmatch(r"0[0-9]+", cell.value):
                    leading_zero_counts[column] += 1
            if len(populated_types) >= 2 and all(kind == "text" for kind in populated_types):
                header_candidates.append(row_number)

    columns = {
        get_column_letter(column): {
            "types": dict(types),
            "blank_cells": bottom - top + 1 - sum(types.values()),
            "zero_count": zero_counts[column],
            "leading_zero_text_count": leading_zero_counts[column],
        }
        for column, types in types_by_column.items()
    }
    result = {
        "name": sheet.title,
        "reported_extent": reported_extent,
        "profiled_window": window,
        "text_header_candidate_rows": header_candidates,
        "merged_ranges": sorted(str(region) for region in sheet.merged_cells.ranges),
        "tables": [
            {"name": table.name, "range": table.ref, "header_row_count": table.headerRowCount}
            for table in sheet.tables.values()
        ],
        "hidden_rows_in_window": [
            index for index, dimension in sheet.row_dimensions.items()
            if dimension.hidden and top <= index <= bottom
        ] if window else [],
        "hidden_column_spans": [
            {"first": get_column_letter(dimension.min), "last": get_column_letter(dimension.max)}
            for dimension in sheet.column_dimensions.values()
            if dimension.hidden and dimension.min is not None and dimension.max is not None
        ],
        "columns": columns,
        "formula_count": formula_count,
        "formula_locations": formula_locations,
    }
    if header_bounds:
        hleft, htop, hright, hbottom = header_bounds
        result["header_cells"] = [
            header_cell(cell)
            for row in sheet.iter_rows(min_row=htop, max_row=hbottom, min_col=hleft, max_col=hright)
            for cell in row
        ]
    return result


def inspect_excel(path, options):
    from openpyxl import load_workbook

    if options.header_range and not options.sheet:
        raise InspectionError("--header-range requires --sheet.")
    bounds = bounded_range(options.range or DEFAULT_RANGE, max_rows=200)
    header_bounds = bounded_range(options.header_range, max_rows=4) if options.header_range else None
    workbook = load_workbook(path, data_only=False, keep_links=False)
    try:
        worksheets = {sheet.title: sheet for sheet in workbook.worksheets}
        names = list(worksheets)
        if options.sheet:
            if options.sheet not in worksheets:
                raise InspectionError("The requested worksheet was not found.")
            selected = [options.sheet]
        else:
            selected = names[:MAX_WORKSHEETS]
        return {
            "format": "xlsx",
            "sheets": [
                {
                    "name": name,
                    "kind": "worksheet" if name in worksheets else "chartsheet",
                    "visibility": workbook[name].sheet_state,
                }
                for name in workbook.sheetnames
            ],
            "inspected_sheets": [inspect_sheet(worksheets[name], bounds, header_bounds) for name in selected],
            "worksheets_without_profile": [name for name in names if name not in selected],
            "coverage": {
                "requested_window": options.range or DEFAULT_RANGE,
                "formula_values_verified": False,
                "formula_locations_cap": 30,
                "header_candidates_are_unconfirmed": True,
                "cell_profiles_include_all_rows_in_the_window": True,
            },
        }
    finally:
        workbook.close()


def heading_level(paragraph, qn):
    for element in (paragraph._p, paragraph.style.element if paragraph.style else None):
        if element is not None:
            properties = element.find(qn("w:pPr"))
            outline = properties.find(qn("w:outlineLvl")) if properties is not None else None
            if outline is not None:
                raw_level = outline.get(qn("w:val"), "")
                if len(raw_level) == 1 and raw_level in "012345678":
                    return int(raw_level) + 1
                if raw_level == "9":
                    return None
    name = paragraph.style.style_id if paragraph.style else ""
    match = re.fullmatch(r"Heading([1-9])", name)
    return int(match[1]) if match else None


def inspect_word(path):
    from docx import Document
    from docx.oxml.ns import qn
    from docx.table import Table
    from docx.text.paragraph import Paragraph

    document = Document(path)
    blocks = [node for node in document.element.body if node.tag != qn("w:sectPr")]
    headings = []
    tables = []
    other_blocks = 0
    for index, block in enumerate(blocks[:MAX_WORD_BLOCKS], 1):
        if block.tag == qn("w:p"):
            paragraph = Paragraph(block, document)
            level = heading_level(paragraph, qn)
            if level and paragraph.text.strip():
                headings.append({
                    "block": index, "level": level, "style": paragraph.style.name,
                    "text": paragraph.text[:160], "text_truncated": len(paragraph.text) > 160,
                })
        elif block.tag == qn("w:tbl"):
            table = Table(block, document)
            table_rows = block.findall(qn("w:tr"))
            repeating = [
                row_number
                for row_number, row in enumerate(table_rows, 1)
                if any(
                    flag.get(qn("w:val"), "1") not in {"0", "false", "off"}
                    for flag in row.xpath("./w:trPr/w:tblHeader")
                )
            ]
            tables.append({
                "block": index, "rows": len(table_rows), "grid_columns": len(table.columns),
                "merged_cells": bool(block.xpath("./w:tr/w:tc/w:tcPr/w:gridSpan | ./w:tr/w:tc/w:tcPr/w:vMerge")),
                "repeating_header_rows": repeating,
            })
        else:
            other_blocks += 1
    return {
        "format": "docx",
        "headings": headings,
        "tables": tables,
        "coverage": {
            "top_level_body_blocks": len(blocks),
            "blocks_examined": min(len(blocks), MAX_WORD_BLOCKS),
            "other_top_level_blocks_in_window": other_blocks,
            "page_numbers_verified": False,
            "rendered_layout_verified": False,
        },
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("file", type=Path, help="One locally accessible .xlsx or .docx attachment")
    parser.add_argument("--sheet", help="Excel only. Inspect this exact worksheet name.")
    parser.add_argument("--range", help=f"Excel only. Profile this grid window. Default is {DEFAULT_RANGE}.")
    parser.add_argument("--header-range", help="Excel only. Read stored labels from a confirmed range on --sheet.")
    options = parser.parse_args()
    try:
        suffix = options.file.suffix.lower()
        if suffix not in {".xlsx", ".docx"}:
            raise InspectionError("The inspector supports .xlsx and .docx.")
        if suffix == ".docx" and any((options.sheet, options.range, options.header_range)):
            raise InspectionError("Worksheet and range options apply to .xlsx only.")
        check_package(options.file)
        evidence = inspect_excel(options.file, options) if suffix == ".xlsx" else inspect_word(options.file)
    except InspectionError as error:
        print(json.dumps({"status": "error", "message": str(error)}))
        return 2
    except BadZipFile:
        print(json.dumps({"status": "error", "message": "The attachment could not be opened as an Office package."}))
        return 2
    except Exception as error:
        # Office parser errors may contain document text or local paths.
        print(json.dumps({"status": "error", "message": f"The reader could not finish ({type(error).__name__})."}))
        return 2
    print(json.dumps({"status": "ok", "file": options.file.name, **evidence}, ensure_ascii=True))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

"""Read bounded, explicit CSV or XLSX tables. Bundled with each consuming skill."""
import csv
from dataclasses import dataclass
from datetime import date, datetime, time, timedelta
from math import isfinite
from pathlib import Path
import re
from zipfile import ZipFile

MAX_FILE_BYTES = 12 * 1024**2
MAX_EXPANDED_BYTES = 48 * 1024**2
MAX_ROWS = 20_000
MAX_COLUMNS = 80
MAX_CELLS = 500_000
EXCEL_TEXT_LIMIT = 32_767
INVALID_XML = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\ufffe\uffff]")
UNSUPPORTED_CELL = object()


@dataclass
class Table:
    headers: list
    rows: list
    sheet: str | None


def validate_headers(cells):
    if not 1 <= len(cells) <= MAX_COLUMNS:
        raise ValueError(f"The table must have 1 to {MAX_COLUMNS} columns.")
    if any(not isinstance(value, str) or not value.strip() or len(value) > 160
           or INVALID_XML.search(value) for value in cells):
        raise ValueError("Use nonempty text headers, each no longer than 160 characters.")
    if len({value.strip().casefold() for value in cells}) != len(cells):
        raise ValueError("Headers must be unique, including after case and whitespace normalization.")
    return cells


def clean_row(values, number, headers):
    if len(values) != len(headers):
        raise ValueError(f"Row {number} has a different number of cells than the header.")
    for position, value in enumerate(values, 1):
        if isinstance(value, str) and (len(value) > EXCEL_TEXT_LIMIT or INVALID_XML.search(value)):
            raise ValueError(f"Row {number}, column {position} has unsupported text.")
        if isinstance(value, float) and not isfinite(value):
            raise ValueError(f"Row {number}, column {position} is non-finite.")
    return number, dict(zip(headers, values))


def read_rows(headers, cells, header_row):
    rows = []
    for number, values in enumerate(cells, header_row + 1):
        if number - header_row > MAX_ROWS or (number - header_row) * len(headers) > MAX_CELLS:
            raise ValueError("This table exceeds the supported row or cell limit.")
        if values and any(value is not None and value != "" for value in values):
            rows.append(clean_row(values, number, headers))
    return rows


def csv_table(path, header_row):
    csv.field_size_limit(EXCEL_TEXT_LIMIT)
    with path.open(encoding="utf-8-sig", newline="") as stream:
        reader = csv.reader(stream, strict=True)
        for _ in range(header_row - 1):
            next(reader, None)
        headers = validate_headers(next(reader, []))
        return Table(headers, read_rows(headers, reader, header_row), None)


def excel_value(cell):
    if cell.data_type in {"f", "e"}:
        return UNSUPPORTED_CELL
    value = cell.value
    if value is None or isinstance(value, (str, int, float, bool, date, datetime, time, timedelta)):
        return value
    return UNSUPPORTED_CELL


def excel_table(path, sheet, header_row):
    from openpyxl import load_workbook

    with ZipFile(path) as archive:
        entries = archive.infolist()
        if len(entries) > 1200 or sum(entry.file_size for entry in entries) > MAX_EXPANDED_BYTES:
            raise ValueError("The workbook exceeds the supported expanded size or package inventory.")
        if any(entry.flag_bits & 1 for entry in entries):
            raise ValueError("Use an unencrypted XLSX that is approved for this task.")
    workbook = load_workbook(path, read_only=False, data_only=False, keep_links=False)
    try:
        visible = [ws for ws in workbook.worksheets if ws.sheet_state == "visible"]
        selected = next((ws for ws in visible if ws.title == sheet), None)
        if sheet is None and len(visible) == 1:
            selected = visible[0]
        if selected is None:
            raise ValueError("Choose one visible worksheet explicitly.")
        hidden_rows = any(dim.hidden and number >= header_row for number, dim in selected.row_dimensions.items())
        hidden_columns = any(dim.hidden for dim in selected.column_dimensions.values())
        if hidden_rows or hidden_columns:
            raise ValueError("The selected sheet has hidden rows or columns. Supply a visible-only values extract.")
        if selected.max_row - header_row > MAX_ROWS or selected.max_column > MAX_COLUMNS or selected.max_row * selected.max_column > MAX_CELLS:
            raise ValueError("The used worksheet range exceeds the supported row, column or cell limit.")
        lines = selected.iter_rows(min_row=header_row)
        headers = [excel_value(cell) for cell in next(lines, ())]
        while headers and headers[-1] is None:
            headers.pop()
        validate_headers(headers)

        def rows():
            for line in lines:
                values = [excel_value(cell) for cell in line]
                if any(value is not None for value in values[len(headers):]):
                    raise ValueError("The sheet includes values beyond its last named column.")
                yield values[:len(headers)]

        return Table(headers, read_rows(headers, rows(), header_row), selected.title)
    finally:
        workbook.close()


def read_table(path, sheet=None, header_row=1):
    path = Path(path)
    if not path.is_file() or path.stat().st_size > MAX_FILE_BYTES:
        raise ValueError("Supply a readable input of at most 12 MiB.")
    if not 1 <= header_row <= 100:
        raise ValueError("Header row must be between 1 and 100.")
    suffix = path.suffix.lower()
    if suffix == ".csv" and sheet is None:
        return csv_table(path, header_row)
    if suffix == ".xlsx":
        return excel_table(path, sheet, header_row)
    raise ValueError("Use UTF-8 CSV or XLSX. Worksheet selection applies only to XLSX.")


def text_value(value):
    if value is None:
        return ""
    if isinstance(value, bool):
        return "TRUE" if value else "FALSE"
    if isinstance(value, datetime):
        return value.date().isoformat() if value.time() == time() else value.isoformat()
    if isinstance(value, (date, time)):
        return value.isoformat()
    if isinstance(value, float) and value.is_integer():
        return str(int(value))
    return str(value)

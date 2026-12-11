"""Compare two approved CSV/XLSX snapshots by a confirmed record key."""
import argparse
from collections import defaultdict
import csv
import os
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import BadZipFile

from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter
from openpyxl.utils.exceptions import InvalidFileException

from tabular_input import UNSUPPORTED_CELL, read_table, text_value


def check_fields(before, after, keys, requested):
    if len(set(keys)) != len(keys) or len(set(requested)) != len(requested):
        raise ValueError("Key and comparison fields must be unique.")
    common = set(before.headers) & set(after.headers)
    if not set(keys).issubset(common):
        raise ValueError("Each key must be present with the exact same header on both sides.")
    if not set(requested).issubset(common) or set(requested) & set(keys):
        raise ValueError("Compared fields must be shared non-key headers.")
    fields = requested or [field for field in before.headers if field in common and field not in keys]
    return fields


def index(table, keys):
    keyed, missing = defaultdict(list), []
    if any(value is UNSUPPORTED_CELL for _, row in table.rows for value in row.values()):
        raise ValueError("A selected table has formulas or error cells. Supply a values-only copy.")
    for number, row in table.rows:
        key = tuple(text_value(row[field]) for field in keys)
        if any(not part.strip() for part in key):
            missing.append((number, key))
        else:
            keyed[key].append((number, row))
    return keyed, missing


def reconcile(before, after, keys, requested, output_fields=(), full_detail=False):
    fields = check_fields(before, after, keys, requested)
    available = list(dict.fromkeys([*before.headers, *after.headers]))
    if output_fields and (len(set(output_fields)) != len(output_fields)
            or not set(output_fields) <= set(available) - set(keys)):
        raise ValueError("Output fields must be unique non-key headers in the selected inputs.")
    if output_fields and not set(fields) <= set(output_fields):
        raise ValueError("Narrow the comparison to approved output fields with --field first.")
    keep = set(available if full_detail else [*keys, *(output_fields or fields)])
    old_headers = [h for h in before.headers if h in keep]
    new_headers = [h for h in after.headers if h in keep]
    old, missing_old = index(before, keys)
    new, missing_new = index(after, keys)
    all_keys = dict.fromkeys([*old, *new])
    non_keys = [field for field in available if field in keep and field not in keys]
    added, missing, changed, duplicate_rows = [], [], [], []
    unchanged_count = changed_count = 0
    duplicate_keys = old_duplicate_rows = new_duplicate_rows = 0
    for key in all_keys:
        left, right = old.get(key, []), new.get(key, [])
        if len(left) > 1 or len(right) > 1:
            duplicate_keys += 1
            old_duplicate_rows += len(left)
            new_duplicate_rows += len(right)
            for side, records in (("Before", left), ("After", right)):
                for number, row in records:
                    duplicate_rows.append((*key, side, number, len(left), len(right),
                                           *(row.get(field) for field in non_keys)))
        elif not left:
            number, row = right[0]
            added.append((*[row[field] for field in new_headers], number))
        elif not right:
            number, row = left[0]
            missing.append((*[row[field] for field in old_headers], number))
        else:
            old_number, old_row = left[0]
            new_number, new_row = right[0]
            previous_count = len(changed)
            for field in fields:
                if text_value(old_row[field]) != text_value(new_row[field]):
                    changed.append((*key, old_number, new_number, field, old_row[field], new_row[field]))
            changed_count += len(changed) != previous_count
            unchanged_count += len(changed) == previous_count

    missing_key_rows = [(*key, side, number)
                        for side, items in (("Before", missing_old), ("After", missing_new))
                        for number, key in items]
    columns = []
    for field in available:
        if field not in keep:
            continue
        if field not in after.headers:
            status = "Before only"
        elif field not in before.headers:
            status = "After only"
        elif field in keys:
            status = "Match key"
        elif field in fields:
            status = "Compared"
        else:
            status = "Shared, excluded"
        columns.append((field, status))

    both = unchanged_count + changed_count
    old_check = len(missing) + both + old_duplicate_rows + len(missing_old)
    new_check = len(added) + both + new_duplicate_rows + len(missing_new)
    if old_check != len(before.rows) or new_check != len(after.rows):
        raise ValueError("Reconciliation totals do not balance.")
    summary = [
        ("Before records", len(before.rows)), ("After records", len(after.rows)),
        ("Added records", len(added)), ("Missing records", len(missing)),
        ("Changed matched records", changed_count),
        ("Unchanged matched records" if fields else "Matched keys (no comparison fields)", unchanged_count),
        ("Changed cells", len(changed)), ("Keys with duplicates", duplicate_keys),
        ("Rows quarantined by duplicate key", len(duplicate_rows)),
        ("Before rows with a missing key", len(missing_old)), ("After rows with a missing key", len(missing_new)),
        ("Before row balance", "Verified"), ("After row balance", "Verified"),
        ("Match fields", " / ".join(keys)), ("Compared fields", len(fields)),
        ("Duplicate rule", "A key repeated on either side excludes that key on both sides."),
        ("Comparison rule", "Exact text comparison after normalizing native numbers, dates and booleans."),
        ("Output scope", "All source fields" if full_detail else "Keys and selected fields only"),
        ("Omitted headers", len(available) - len(keep)),
        ("Omitted before-only headers", len(set(before.headers) - set(after.headers) - keep)),
        ("Omitted after-only headers", len(set(after.headers) - set(before.headers) - keep)),
        ("Position rule", "Before and after row references use input rows. CSV references count logical records."),
    ]

    def metadata_headers(existing, labels):
        result = list(existing)
        for label in labels:
            while label in result:
                label = "_" + label
            result.append(label)
        return result[len(existing):]

    locator = metadata_headers([*old_headers, *new_headers], ["Source row"])[0]
    changed_metadata = metadata_headers(keys, ["Before row", "After row", "Field", "Before value", "After value"])
    duplicate_metadata = metadata_headers([*keys, *non_keys], ["Source", locator, "Before occurrences", "After occurrences"])
    missing_metadata = metadata_headers(keys, ["Source", locator])
    return [
        ("Summary", ["Measure", "Result"], summary),
        ("Added", [*new_headers, locator], added),
        ("Missing", [*old_headers, locator], missing),
        ("Changed", [*keys, *changed_metadata], changed),
        ("Duplicates", [*keys, *duplicate_metadata, *non_keys], duplicate_rows),
        ("Missing Keys", [*keys, *missing_metadata], missing_key_rows),
        ("Columns", ["Column", "Treatment"], columns),
    ]


def write_workbook(output, sheets):
    workbook = Workbook()
    workbook.remove(workbook.active)
    header_fill = PatternFill("solid", fgColor="203856")
    row_fill = PatternFill("solid", fgColor="EDF3F7")
    for title, headers, records in sheets:
        sheet = workbook.create_sheet(title)
        sheet.sheet_view.showGridLines = False
        for row_index, row in enumerate([headers, *records], 1):
            for col_index, value in enumerate(row, 1):
                cell = sheet.cell(row_index, col_index, value)
                if isinstance(value, str):
                    cell.data_type = "s"
                cell.alignment = Alignment(vertical="top", wrap_text=True)
                if row_index == 1:
                    cell.fill = header_fill
                    cell.font = Font(bold=True, color="FFFFFF")
                elif row_index % 2 == 0:
                    cell.fill = row_fill
        sheet.freeze_panes = "A2"
        sheet.auto_filter.ref = sheet.dimensions
        if title == "Summary":
            sheet.column_dimensions["A"].width = 39
            sheet.column_dimensions["B"].width = 78
            for row in range(17, 24):
                sheet.row_dimensions[row].height = 32
        else:
            for index, header in enumerate(headers, 1):
                sheet.column_dimensions[get_column_letter(index)].width = min(42, max(18, len(header) + 3))
    with TemporaryDirectory(dir=output.parent) as folder:
        ready = Path(folder) / "output.xlsx"
        workbook.save(ready)
        os.link(ready, output)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ("before", "after", "output"):
        parser.add_argument("--" + name, type=Path, required=True)
    parser.add_argument("--key", action="append", required=True)
    parser.add_argument("--field", action="append", default=[])
    exposure = parser.add_mutually_exclusive_group()
    exposure.add_argument("--output-field", action="append", default=[])
    exposure.add_argument("--full-detail", action="store_true")
    for side in ("before", "after"):
        parser.add_argument("--" + side + "-sheet")
        parser.add_argument("--" + side + "-header-row", type=int, default=1)
    args = parser.parse_args()
    try:
        if args.output.exists() or args.output.suffix.lower() != ".xlsx":
            raise ValueError("Choose a new .xlsx output path.")
        before = read_table(args.before, args.before_sheet, args.before_header_row)
        after = read_table(args.after, args.after_sheet, args.after_header_row)
        write_workbook(args.output, reconcile(before, after, args.key, args.field, args.output_field, args.full_detail))
        print("Wrote the reconciliation workbook. Both row balances passed.")
    except ValueError as error:
        parser.exit(2, f"Input error: {error}\n")
    except (BadZipFile, csv.Error, InvalidFileException, OSError, ImportError):
        parser.exit(2, "Input error: A supplied CSV/XLSX or the output path was unavailable or invalid.\n")


if __name__ == "__main__":
    main()

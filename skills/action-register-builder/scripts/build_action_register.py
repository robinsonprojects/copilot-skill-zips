#!/usr/bin/env python3
"""Write an Excel action register from reviewed JSON evidence."""

import argparse
import json
import os
import re
from datetime import date
from pathlib import Path
from tempfile import NamedTemporaryFile
from textwrap import wrap

from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter


ACTION_COLUMNS = (
    ("action", "Action", 35),
    ("owner", "Owner", 19),
    ("due_date", "Due Date", 14),
    ("status", "Status", 15),
    ("unresolved_details", "Unresolved Details", 33),
    ("source", "Source", 29),
    ("source_excerpt", "Source Excerpt", 47),
)
UNRESOLVED_COLUMNS = (
    ("item", "Unresolved Item", 43),
    ("source", "Source", 32),
    ("source_excerpt", "Source Excerpt", 56),
)
NULLABLE_ACTION_FIELDS = {"owner", "due_date", "status", "unresolved_details"}
STATUSES = {"Open", "In progress", "Blocked", "Complete", "Canceled"}
ISO_DATE = re.compile(r"[0-9]{4}-[0-9]{2}-[0-9]{2}")
INVALID_XML_CHARS = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\ud800-\udfff\ufffe\uffff]")
MAX_CELL_LENGTH = 32_767
MAX_DATA_ROWS = 1_048_575


def validate_fields(value, fields, location):
    if not isinstance(value, dict) or set(value) != fields:
        expected = ", ".join(sorted(fields))
        raise ValueError(f"{location} must be an object with these fields: {expected}")


def validate_rows(rows, key, columns, nullable=()):
    if not isinstance(rows, list):
        raise ValueError(f"{key} must be an array")
    if len(rows) > MAX_DATA_ROWS:
        raise ValueError(f"{key} exceeds the Excel worksheet row limit")

    fields = {name for name, _, _ in columns}
    for index, row in enumerate(rows, start=1):
        location = f"{key} row {index}"
        validate_fields(row, fields, location)
        for name, value in row.items():
            if value is None and name in nullable:
                continue
            if not isinstance(value, str) or not value.strip():
                raise ValueError(f"{location}.{name} must contain text")
            if len(value.encode("utf-16-le", errors="surrogatepass")) // 2 > MAX_CELL_LENGTH:
                raise ValueError(f"{location}.{name} exceeds the Excel cell length limit")
            if INVALID_XML_CHARS.search(value):
                raise ValueError(f"{location}.{name} contains an unsupported character")


def parse_due_date(value, location):
    if value is None:
        return None
    if not ISO_DATE.fullmatch(value):
        raise ValueError(f"{location} must be a YYYY-MM-DD date")
    try:
        parsed = date.fromisoformat(value)
    except ValueError as error:
        raise ValueError(f"{location} is not a calendar date") from error
    if parsed < date(1900, 1, 1):
        raise ValueError(f"{location} must be January 1, 1900 or later")
    return parsed


def load_input(path):
    with path.open(encoding="utf-8") as file:
        data = json.load(file)
    validate_fields(data, {"actions", "unresolved_items"}, "Input")
    actions = data["actions"]
    unresolved_items = data["unresolved_items"]
    validate_rows(actions, "actions", ACTION_COLUMNS, NULLABLE_ACTION_FIELDS)
    validate_rows(unresolved_items, "unresolved_items", UNRESOLVED_COLUMNS)

    for index, action in enumerate(actions, start=1):
        location = f"actions row {index}"
        action["due_date"] = parse_due_date(action["due_date"], f"{location}.due_date")
        if action["status"] is not None and action["status"] not in STATUSES:
            raise ValueError(f"{location}.status must use a supported status or null")
        if (
            (action["owner"] is None or action["due_date"] is None)
            and action["unresolved_details"] is None
        ):
            raise ValueError(f"{location}.unresolved_details must explain the blank owner or date")
    return actions, unresolved_items


def write_sheet(sheet, rows, columns, prefix, freeze_panes):
    columns = (("id", "ID", 13),) + columns
    header_fill = PatternFill("solid", fgColor="243350")
    stripe_fill = PatternFill("solid", fgColor="EFF4FA")
    header_font = Font(name="Aptos", size=11, bold=True, color="FFFFFF")
    body_font = Font(name="Aptos", size=11, color="1C2A40")
    header_alignment = Alignment(vertical="center")
    body_alignment = Alignment(vertical="top", wrap_text=True)

    sheet.sheet_view.showGridLines = False
    sheet.freeze_panes = freeze_panes
    sheet.row_dimensions[1].height = 26
    for index, (_, header, width) in enumerate(columns, start=1):
        sheet.column_dimensions[get_column_letter(index)].width = width
        cell = sheet.cell(row=1, column=index, value=header)
        cell.font = header_font
        cell.fill = header_fill
        cell.alignment = header_alignment

    for row_number, row in enumerate(rows, start=2):
        row_id = f"{prefix}-{row_number - 1:03d}"
        line_count = 1
        for column_number, (key, _, width) in enumerate(columns, start=1):
            value = row_id if key == "id" else row[key]
            cell = sheet.cell(row=row_number, column=column_number, value=value)
            cell.font = body_font
            cell.alignment = body_alignment
            if row_number % 2 == 0:
                cell.fill = stripe_fill
            if isinstance(value, str):
                # Force source text to remain literal, including formulas and error codes.
                cell.data_type = "s"
                estimated_width = max(1, int(width * 0.9))
                wrapped_lines = sum(
                    max(1, len(wrap(line, estimated_width))) for line in value.splitlines()
                )
                line_count = max(line_count, wrapped_lines)
            elif key == "due_date":
                cell.number_format = "yyyy-mm-dd"
        sheet.row_dimensions[row_number].height = min(408, 14 * line_count + 6)

    sheet.auto_filter.ref = f"A1:{get_column_letter(len(columns))}{len(rows) + 1}"


def build_register(input_path, output_path):
    if output_path.suffix.lower() != ".xlsx":
        raise ValueError("Output must use the .xlsx extension")
    actions, unresolved_items = load_input(input_path)

    workbook = Workbook()
    actions_sheet = workbook.active
    actions_sheet.title = "Actions"
    write_sheet(actions_sheet, actions, ACTION_COLUMNS, "A", "C2")
    unresolved_sheet = workbook.create_sheet("Unresolved Items")
    write_sheet(unresolved_sheet, unresolved_items, UNRESOLVED_COLUMNS, "U", "C2")

    temporary_path = None
    try:
        with NamedTemporaryFile(dir=output_path.parent, suffix=".xlsx", delete=False) as file:
            temporary_path = Path(file.name)
            workbook.save(file)
        os.link(temporary_path, output_path)
    finally:
        if temporary_path is not None:
            temporary_path.unlink(missing_ok=True)
    return len(actions), len(unresolved_items)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", type=Path, required=True, help="Reviewed JSON input")
    parser.add_argument("--output", type=Path, required=True, help="Output Excel workbook")
    args = parser.parse_args()

    try:
        if args.input.resolve() == args.output.resolve():
            raise ValueError("Input and output must be separate files")
        action_count, unresolved_count = build_register(args.input, args.output)
    except FileExistsError:
        parser.exit(1, "Action Register Builder: Choose a new output filename.\n")
    except (OSError, ValueError) as error:
        parser.exit(1, f"Action Register Builder: {error}\n")

    print(f"Wrote {action_count} action(s) and {unresolved_count} unresolved item(s) to {args.output}")


if __name__ == "__main__":
    main()

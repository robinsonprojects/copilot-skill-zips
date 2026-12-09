"""Write an editable, values-only Excel workbook to a fresh destination."""
from datetime import date, datetime
import os
from pathlib import Path
import re
from tempfile import NamedTemporaryFile

from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter

INVALID_XML = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\ufffe\uffff]")

SIDEBAR = (
    ("Purpose", "One Records row per PDF. Blank fields are unresolved or optional and absent. Use Field Evidence and Review before relying on values."),
    ("Page references", "PDF page is the one-based physical position in the named input, regardless of printed page labels. Blank page references mean none was verified."),
    ("OCR score", "Minimum recognized Tesseract word score in the matched label and value. It is a screening heuristic, not a calibrated probability. PDF text carries no OCR score."),
    ("Review", "Review points to low scores, missing or blank data, invalid formats, competing readings, and unreadable or skipped content. An OCR engine can miss an entire word without scoring it."),
    ("Evidence", "Field Evidence retains one row per candidate occurrence and identifies selected rows. A matched label with no readable value still has a physical source page."),
    ("Corrections", "Edit Records as needed after checking the original PDF and record decisions in Reviewer note. Evidence and Review describe the original run and do not recalculate after edits."),
    ("Sensitive information", "This workbook contains requested values and the evidence shown in the workbook. Follow the source's handling restrictions when sharing."),
)


def literal(sheet, row, column, value):
    cell = sheet.cell(row, column)
    if isinstance(value, str):
        cell.value = INVALID_XML.sub("\ufffd", value)[:32767]
        cell.data_type = "s"
    else:
        cell.value = value
        if isinstance(value, (date, datetime)):
            cell.number_format = "yyyy-mm-dd"
    return cell


def table(workbook, title, headers, rows, widths):
    sheet = workbook.create_sheet(title)
    sheet.sheet_view.showGridLines = False
    sheet.freeze_panes = "C2" if title != "Read Me" else "A2"
    for column, header in enumerate(headers, 1):
        cell = literal(sheet, 1, column, header)
        cell.fill = PatternFill("solid", fgColor="173752")
        cell.font = Font(bold=True, color="FFFFFF")
        cell.alignment = Alignment(wrap_text=True, vertical="center")
        sheet.column_dimensions[get_column_letter(column)].width = widths[column - 1]
    sheet.row_dimensions[1].height = 26
    for row_number, record in enumerate(rows, 2):
        line_count = 1
        for column, value in enumerate(record, 1):
            cell = literal(sheet, row_number, column, value)
            cell.alignment = Alignment(wrap_text=True, vertical="top")
            if row_number % 2 == 0:
                cell.fill = PatternFill("solid", fgColor="ECF3F8")
            if isinstance(value, str):
                line_count = max(line_count, sum(max(1, len(line) // max(8, widths[column - 1] - 4) + 1)
                                                for line in value.splitlines()))
        sheet.row_dimensions[row_number].height = min(105, 15 * line_count + 5)
    if title != "Read Me":
        sheet.auto_filter.ref = f"A1:{get_column_letter(len(headers))}{sheet.max_row}"
    return sheet


def write_workbook(destination, fields, records, evidence, review, pages, threshold, language):
    workbook = Workbook()
    workbook.remove(workbook.active)
    details = [*SIDEBAR, ("Run settings", f"OCR threshold {threshold:g}/100. OCR language: {language}.")]
    table(workbook, "Read Me", ["Topic", "How to use this workbook"], details, [26, 97])
    headers = ["Document ID", "Source PDF", "Status of intake", "Reviewer note", *(item.name for item in fields)]
    table(workbook, "Records", headers, records, [15, 34, 26, 28, *[24 for _ in fields]])
    table(workbook, "Field Evidence",
          ["Document ID", "Source PDF", "Field", "PDF page", "Method", "Candidate", "OCR word score", "Disposition", "Matched text"],
          evidence, [15, 34, 25, 12, 16, 32, 18, 23, 52])
    table(workbook, "Review",
          ["Document ID", "Source PDF", "Field", "PDF page", "Issue", "Candidate", "OCR word score", "Review instruction", "Reviewer note"],
          review, [15, 34, 25, 12, 28, 32, 18, 53, 26])
    table(workbook, "Pages",
          ["Document ID", "Source PDF", "PDF page", "Method", "Text words", "OCR words", "Page status"],
          pages, [15, 34, 12, 20, 13, 13, 47])

    target = Path(destination)
    with NamedTemporaryFile(prefix=".pdf-intake-", suffix=".xlsx", dir=target.parent, delete=False) as handle:
        temporary = Path(handle.name)
    try:
        workbook.save(temporary)
        os.link(temporary, target)
    finally:
        temporary.unlink(missing_ok=True)

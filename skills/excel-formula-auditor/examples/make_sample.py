"""Create a fictional workbook with deliberately inconsistent calculations."""
from argparse import ArgumentParser
from io import BytesIO
from pathlib import Path

from xlsxwriter import Workbook


def sample(path):
    buffer = BytesIO()
    with Workbook(buffer, {"in_memory": True, "strings_to_formulas": False, "strings_to_urls": False}) as book:
        sheet = book.add_worksheet("Capacity")
        sheet.write_row("A1", ["Team", "Completed", "Target", "Completion rate", "Misc check"])
        for number in range(2, 11):
            sheet.write_row(number - 1, 0, [f"Fictional {number}", 8, 0 if number == 6 else 10])
        for number in range(2, 6):
            sheet.write_formula(f"D{number}", f'=IF(C{number}=0,"",B{number}/C{number})', None, .8)
        sheet.write_formula("D6", "=B6/C6", None, "#DIV/0!")
        sheet.write_number("D7", .75)
        sheet.write_formula("D9", "=#REF!+B9", None, "#REF!")
        sheet.write_formula("D10", '=IF(C10=0,"",B10/C10)', None, .8)
        sheet.write_formula("E2", '=COUNTIF(A2,"#REF!")', None, 0)
        hidden = book.add_worksheet("Hidden")
        hidden.hide()
        hidden.write_number("A1", 10)
    with path.open("xb") as target:
        target.write(buffer.getbuffer())


if __name__ == "__main__":
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--output", required=True, type=Path)
    args = parser.parse_args()
    if args.output.suffix.lower() != ".xlsx":
        parser.error("Use a fresh .xlsx output.")
    sample(args.output)

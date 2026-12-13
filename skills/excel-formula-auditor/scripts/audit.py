"""Inspect confirmed calculated ranges in a local Excel workbook."""
from argparse import ArgumentParser
from collections import Counter
from io import BytesIO
import json
from pathlib import Path
import re
from zipfile import BadZipFile, ZipFile

from openpyxl import load_workbook
from openpyxl.formula.tokenizer import Tokenizer, TokenizerError
from openpyxl.formula.translate import Translator, TranslatorError
from openpyxl.utils import get_column_letter, range_boundaries
from xlsxwriter import Workbook

COLUMN_RANGE = re.compile(r"[A-Z]{1,3}[1-9][0-9]{0,6}(?::[A-Z]{1,3}[1-9][0-9]{0,6})?", re.I)
DIRECT_CELL = re.compile(r"\$?[A-Z]{1,3}\$?[1-9][0-9]{0,6}", re.I)
def protected_division(items, position, divisor):
    # Only recognize narrow guards around this exact operation. IFNA does not catch division errors.
    values = [item.value.upper() for item in items]
    stack = []
    for index, token in enumerate(items[:position]):
        if token.subtype == "OPEN":
            stack.append([index, 0])
        elif token.subtype == "CLOSE" and stack:
            stack.pop()
        elif token.type == "SEP" and stack:
            stack[-1][1] += 1
    for start, arg in reversed(stack):
        if values[start] == "IFERROR(" and arg == 0:
            return True
        if values[start] != "IF(" or values[start+4:start+5] != [","]:
            continue
        a, op, b = values[start+1:start+4]
        ref = divisor.value.upper().replace("$", "")
        matched = ((a.replace("$", "") == ref and b == "0")
                   or (b.replace("$", "") == ref and a == "0"))
        if matched and ((op == "=" and arg == 2) or (op == "<>" and arg == 1)):
            return True
    return False
HEADERS = ["Sheet", "Declared range", "Cell", "Finding", "Observed value or formula", "Suggested formula", "Review action"]


def scope(workbook, ranges):
    selected = []
    count = 0
    for spec in ranges:
        sheet_name, separator, address = spec.rpartition("!")
        if not separator or not COLUMN_RANGE.fullmatch(address):
            raise ValueError("Use Sheet!D2:D100 or Sheet!D2 to declare a calculated column range.")
        if sheet_name.startswith("'") and sheet_name.endswith("'"):
            sheet_name = sheet_name[1:-1].replace("''", "'")
        if sheet_name not in workbook.sheetnames or workbook[sheet_name].sheet_state != "visible":
            raise ValueError("Choose an existing visible worksheet.")
        left, first, right, last = range_boundaries(address.upper())
        if left != right or first > last or right > 16384 or last > 1_048_576:
            raise ValueError("Each scope must be a forward, single-column Excel range.")
        if any(name == sheet_name and col == left and first <= finish and start <= last
               for name, col, start, finish in selected):
            raise ValueError("Choose nonoverlapping ranges on the same worksheet.")
        count += last - first + 1
        if count > 2500:
            raise ValueError("Audit up to 2,500 expressly selected cells per run.")
        selected.append((sheet_name, left, first, last))
    return selected, count


def tokens(formula):
    return [item for item in Tokenizer(formula).items if item.type != "WHITE-SPACE"]


def is_broken(items):
    return any(item.type == "OPERAND" and item.subtype in {"ERROR", "RANGE"}
               and "#REF!" in item.value.upper() for item in items)


def shape(formula, origin, anchor):
    translated = Translator(formula, origin=origin).translate_formula(anchor)
    return tuple((item.type, item.subtype, item.value) for item in Tokenizer(translated).items), translated


def direct_divisor(items, start):
    index, parentheses = start, 0
    while index < len(items):
        token = items[index]
        if token.type == "PAREN" and token.subtype == "OPEN":
            parentheses += 1
        elif token.type != "OPERATOR-PREFIX" or token.value not in {"+", "-"}:
            break
        index += 1
    if index == len(items) or items[index].type != "OPERAND":
        return None
    end = index + 1 + parentheses
    closing = items[index + 1:end]
    if len(closing) != parentheses or any(t.type != "PAREN" or t.subtype != "CLOSE" for t in closing):
        return None
    if end < len(items) and items[end].value == "^":
        return None
    return items[index]


def review_divisor(items, data, sheet):
    for position, op in enumerate(items):
        if op.type != "OPERATOR-INFIX" or op.value != "/":
            continue
        divisor = direct_divisor(items, position + 1)
        if divisor is None or protected_division(items, position, divisor):
            continue
        if divisor.subtype == "NUMBER" and float(divisor.value) == 0:
            return "The formula divides by literal zero. Decide what the calculation should return for that case."
        if divisor.subtype == "RANGE" and DIRECT_CELL.fullmatch(divisor.value):
            reference = divisor.value.replace("$", "").upper()
            source = sheet[reference]
            value = data[reference].value
            if value in (0, "") or (value is None and source.data_type != "f"):
                return f"Divisor {reference} is zero or blank in the saved workbook. Test a guard in a copy."
    return None


def audit_range(sheet, cached, column, first, last):
    label = f"{get_column_letter(column)}{first}:{get_column_letter(column)}{last}"
    anchor = sheet.cell(first, column).coordinate
    findings, rollup, comparable, formulas = [], [], [], 0
    for number in range(first, last + 1):
        cell = sheet.cell(number, column)
        cached_cell = cached[cell.coordinate]
        original = cell.value
        record = (sheet.title, label, cell.coordinate)

        def add(finding, direction, suggestion=None):
            current = original if isinstance(original, (str, int, float, bool, type(None))) else type(original).__name__
            findings.append((*record, finding, current, suggestion, direction))

        if cached_cell.data_type == "e":
            add("Cached Excel error", f"Saved result is {cached_cell.value}. Verify after recalculating in Excel.")
        if original is None:
            add("Blank calculated cell", "Confirm whether this row should contain a formula.")
        elif cell.data_type not in {"f", "e"}:
            add("Hard-coded value", "Confirm whether this is an intended override or a missing formula.")
        elif cell.data_type == "f":
            formulas += 1
            if not isinstance(original, str):
                add("Formula type needs review", "Inspect this special formula in the workbook.")
                continue
            if cached_cell.value is None:
                rollup.append(cell.coordinate)
            try:
                parts = tokens(original)
                if is_broken(parts):
                    add("Broken reference", "Trace the intended cell or range to its current location.")
                    continue
                action = review_divisor(parts, cached, sheet)
                if action:
                    add("Direct divisor is zero or blank", action)
                key, translated = shape(original, cell.coordinate, anchor)
                if not is_broken(tokens(translated)):
                    comparable.append((key, translated, cell.coordinate, original))
                else:
                    add("Formula pattern needs review", "The formula cannot be compared at the range anchor.")
            except (TokenizerError, TranslatorError, ValueError):
                add("Formula format needs review", "Check the expression in Excel. Automatic comparison was unavailable.")

    patterns = Counter(item[0] for item in comparable)
    if len(comparable) >= 3 and patterns:
        dominant, votes = patterns.most_common(1)[0]
        if votes > len(comparable) / 2:
            exemplar = next(item[1] for item in comparable if item[0] == dominant)
            for key, _, coordinate, original in comparable:
                if key != dominant:
                    candidate = None
                    try:
                        proposal = Translator(exemplar, origin=anchor).translate_formula(coordinate)
                        if not is_broken(tokens(proposal)):
                            candidate = proposal
                    except (TokenizerError, TranslatorError, ValueError):
                        pass
                    findings.append((sheet.title, label, coordinate, "Formula pattern differs", original, candidate,
                                     "Compare against the majority pattern. Confirm distinct rules before editing."))

    summary = (sheet.title, label, last - first + 1, formulas, len(comparable), len(rollup), len(findings))
    return summary, findings


def open_source(path, data_only):
    return load_workbook(path, data_only=data_only, read_only=False, keep_links=False)


def inspect(path, ranges):
    if not path.is_file() or path.suffix.lower() != ".xlsx" or path.stat().st_size > 12 * 1024**2:
        raise ValueError("Provide a local unencrypted .xlsx no larger than 12 MiB.")
    with ZipFile(path) as archive:
        items = archive.infolist()
        if (len(items) > 1200 or sum(i.file_size for i in items) > 48 * 1024**2
                or any(i.flag_bits & 1 for i in items)):
            raise ValueError("Supply a smaller unencrypted workbook.")
    workbook = open_source(path, data_only=False)
    try:
        cached = open_source(path, data_only=True)
        try:
            selected, count = scope(workbook, ranges)
            summaries, findings = [], []
            for name, column, first, last in selected:
                summary, checks = audit_range(workbook[name], cached[name], column, first, last)
                summaries.append(summary)
                findings.extend(checks)
            return count, summaries, findings
        finally:
            cached.close()
    finally:
        workbook.close()


def write_sheet(book, name, headers, rows, widths):
    out = book.add_worksheet(name)
    heading = book.add_format({"bold": True, "bg_color": "#173752", "font_color": "#FFFFFF", "text_wrap": True})
    body = book.add_format({"valign": "top", "text_wrap": True})
    out.hide_gridlines(2)
    out.freeze_panes(1, 0)
    for column, width in enumerate(widths):
        out.set_column(column, column, width, body)
        out.write_string(0, column, headers[column], heading)
    out.set_row(0, 30)
    out.autofilter(0, 0, len(rows), len(headers) - 1)
    for row, values in enumerate(rows, 1):
        out.set_row(row, 34 if name == "Findings" else 23)
        for column, value in enumerate(values):
            if isinstance(value, str):
                out.write_string(row, column, value)
            elif value is not None:
                out.write(row, column, value)


def save_report(path, summaries, findings):
    buffer = BytesIO()
    with Workbook(buffer, {"in_memory": True, "strings_to_formulas": False, "strings_to_urls": False}) as book:
        write_sheet(book, "Scope", ["Sheet", "Declared range", "Cells", "Formulas", "Comparable formulas",
                                    "Blank or uncached results", "Findings"],
                    summaries, [21, 19, 12, 12, 21, 27, 14])
        write_sheet(book, "Findings", HEADERS, findings, [20, 17, 10, 28, 37, 37, 58])
    with path.open("xb") as target:
        target.write(buffer.getbuffer())


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--input", required=True, type=Path)
    parser.add_argument("--range", action="append", required=True, dest="ranges")
    parser.add_argument("--output", type=Path)
    args = parser.parse_args()
    try:
        if args.output and (args.output.suffix.lower() != ".xlsx" or args.output.exists() or args.output.is_symlink()):
            raise ValueError("Choose a fresh .xlsx report path.")
        count, summaries, findings = inspect(args.input, args.ranges)
        result = {"ranges": len(summaries), "cells": count, "findings": len(findings)}
        if args.output:
            save_report(args.output, summaries, findings)
        else:
            result["blank_or_uncached_results"] = sum(row[5] for row in summaries)
            result["details"] = [dict(zip(HEADERS, line)) for line in findings]
        print(json.dumps(result, ensure_ascii=False))
    except (OSError, BadZipFile, ValueError, KeyError) as error:
        parser.exit(2, f"Excel audit could not complete. {error}\n")


if __name__ == "__main__":
    main()

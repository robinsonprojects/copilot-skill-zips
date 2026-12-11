"""Build an editable Excel dashboard from selected columns in a supplied table."""
from argparse import ArgumentParser
from collections import Counter, defaultdict
from datetime import date, datetime, time
from decimal import Decimal, InvalidOperation
from io import BytesIO
import json
from pathlib import Path
import re
from zipfile import BadZipFile

from xlsxwriter import Workbook

from tabular_input import read_table

NUMBER = re.compile(r"[+-]?(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+)")
DAY = re.compile(r"[0-9]{4}-[0-9]{2}-[0-9]{2}")
TITLE = "#173752"


def metric(value):
    if isinstance(value, bool) or not isinstance(value, (str, float, int)):
        raise ValueError("Metric is blank or is not a supplied number.")
    value = str(value).strip()
    if len(value) > 35 or not NUMBER.fullmatch(value):
        raise ValueError("Metric must be a plain decimal number.")
    number = Decimal(value)
    if abs(number) >= 10**12 or len(number.as_tuple().digits) > 14:
        raise ValueError("Metric exceeds supported Excel precision.")
    return number


def day(value):
    if isinstance(value, datetime) and value.time() == time():
        value = value.date()
    if type(value) is date:
        if value < date(1900, 3, 1):
            raise ValueError("Date precedes the supported Excel range.")
        return value
    if isinstance(value, str) and DAY.fullmatch(value.strip()):
        return day(date.fromisoformat(value.strip()))
    raise ValueError("Date must be an Excel date or YYYY-MM-DD.")


def read_rows(table, category, measure, when):
    required = [category, measure, *([when] if when else [])]
    if len(set(required)) != len(required) or any(name not in table.headers for name in required):
        raise ValueError("Select distinct existing field names for category, metric, and optional date.")
    records, rejected, names = [], [], {}
    for source_row, values in table.rows:
        try:
            label = values[category]
            if not isinstance(label, str) or not 1 <= len(label.strip()) <= 80:
                raise ValueError("Category must be nonblank text of 80 characters or less.")
            amount = metric(values[measure])
            day_value = day(values[when]) if when else None
            normalized = names.setdefault(label.strip().casefold(), label.strip())
            records.append((source_row, normalized, amount, day_value))
        except (InvalidOperation, ValueError) as error:
            rejected.append((source_row, str(error)))
    if not records:
        raise ValueError(f"No usable rows. Review the selected field formats. Excluded rows: {len(rejected)}.")
    return records, rejected


def matrix(records, index):
    sums, counts = defaultdict(Decimal), Counter()
    for row in records:
        item = row[index]
        sums[item] += row[2]
        counts[item] += 1
    return [(key, sums[key], counts[key]) for key in sorted(sums)]


def setup(sheet, columns, fmt, widths):
    sheet.hide_gridlines(2)
    sheet.freeze_panes(1, 0)
    for col, (label, width) in enumerate(zip(columns, widths)):
        sheet.set_column(col, col, width)
        sheet.write_string(0, col, label, fmt)


def write_data(book, records, when, head, dates):
    sheet = book.add_worksheet("Data")
    headers = ["Source row", "Category", "Value", *(["Date"] if when else [])]
    setup(sheet, headers, head, [14, 27, 19, 16])
    for row_number, (source, category, total, date_value) in enumerate(records, 1):
        sheet.write_number(row_number, 0, source)
        sheet.write_string(row_number, 1, category)
        sheet.write_number(row_number, 2, float(total))
        if when:
            sheet.write_datetime(row_number, 3, date_value, dates)
    sheet.add_table(0, 0, len(records), len(headers) - 1,
                    {"name": "DashboardData", "columns": [{"header": label} for label in headers]})


def write_summary(book, name, key, values, head, numbers, dates):
    sheet = book.add_worksheet(name)
    setup(sheet, [key, "Total", "Rows"], head, [31, 18, 14])
    for row, (item, subtotal, count) in enumerate(values, 1):
        cell = f"A{row + 1}"
        if key == "Date":
            sheet.write_datetime(row, 0, item, dates)
            criterion = cell
        else:
            sheet.write_string(row, 0, item)
            # Exact match even when a category contains an Excel criteria wildcard.
            criterion = f'"="&SUBSTITUTE(SUBSTITUTE(SUBSTITUTE({cell},"~","~~"),"*","~*"),"?","~?")'
        sheet.write_formula(row, 1, f"=SUMIF(DashboardData[{key}],{criterion},DashboardData[Value])",
                            numbers, float(subtotal))
        sheet.write_formula(row, 2, f"=COUNTIF(DashboardData[{key}],{criterion})", None, count)


def insert_chart(book, dash, source, length, kind, location, metric_label):
    chart = book.add_chart({"type": kind})
    chart.add_series({"name": metric_label, "categories": [source, 1, 0, length, 0],
                      "values": [source, 1, 1, length, 1],
                      "fill": {"color": "#276F9B"}, "line": {"color": "#276F9B", "width": 2.5}})
    chart.set_title({"name": f"{metric_label} by {'date' if kind == 'line' else 'category'}"})
    chart.set_legend({"none": True})
    if kind == "line":
        chart.set_x_axis({"date_axis": True, "num_format": "mmm d"})
    chart.set_y_axis({"name": metric_label})
    chart.set_size({"width": 600, "height": 310})
    dash.insert_chart(location, chart)


def write_dashboard(output, records, rejected, args):
    category = matrix(records, 1)
    timeline = matrix(records, 3) if args.date else []
    if len(category) > 24 or len(timeline) > 60:
        raise ValueError("Choose a narrower view with up to 24 categories and 60 periods.")
    total = sum(row[2] for row in records)
    buffer = BytesIO()
    with Workbook(buffer, {"in_memory": True, "strings_to_urls": False, "strings_to_formulas": False}) as book:
        head = book.add_format({"bold": True, "bg_color": TITLE, "font_color": "#FFFFFF"})
        amounts = book.add_format({"num_format": "General"})
        dates = book.add_format({"num_format": "yyyy-mm-dd"})
        dash = book.add_worksheet("Dashboard")
        dash.hide_gridlines(2)
        dash.set_column("A:A", 42)
        dash.set_column("B:B", 19)
        dash.merge_range("A1:H1", "Metrics dashboard", head)
        dash.write_string("A2", f"Measure: {args.metric} by {args.category}" + (f" and {args.date}" if args.date else ""))
        dash.write_string("A4", "Total value")
        dash.write_formula("B4", "=SUM(DashboardData[Value])", amounts, float(total))
        dash.write_string("A5", "Rows in data table")
        dash.write_formula("B5", "=ROWS(DashboardData[Value])", None, len(records))
        category_end = len(category) + 1
        dash.write_string("A6", "Rows outside chart categories")
        dash.write_formula("B6", f"=B5-SUM('Category Summary'!C2:C{category_end})", None, 0)
        dash.write_string("A7", "Rows outside chart dates")
        if timeline:
            date_end = len(timeline) + 1
            dash.write_formula("B7", f"=B5-SUM('Date Summary'!C2:C{date_end})", None, 0)
        else:
            dash.write_string("B7", "No date chart")
        dash.write_string("A8", "Source rows excluded")
        dash.write_number("B8", len(rejected))
        dash.write_string("A9", "Add rows inside the Excel table. Rebuild for new categories or dates.")
        dash.write_string("A10", "Blank or nonnumeric metric rows")
        dash.write_formula("B10", "=B5-COUNT(DashboardData[Value])", None, 0)
        warn = book.add_format({"bg_color": "#FFE1B7", "font_color": "#6B3106"})
        dash.conditional_format("B6:B8", {"type": "cell", "criteria": ">", "value": 0, "format": warn})
        dash.conditional_format("B10", {"type": "cell", "criteria": ">", "value": 0, "format": warn})
        write_data(book, records, args.date, head, dates)
        write_summary(book, "Category Summary", "Category", category, head, amounts, dates)
        if timeline:
            write_summary(book, "Date Summary", "Date", timeline, head, amounts, dates)
        review = book.add_worksheet("Excluded Rows")
        setup(review, ["Source row", "Reason"], head, [15, 65])
        for index, (physical, reason) in enumerate(rejected, 1):
            review.write_number(index, 0, physical)
            review.write_string(index, 1, reason)
        insert_chart(book, dash, "Category Summary", len(category), "column", "A11", args.metric)
        if timeline:
            insert_chart(book, dash, "Date Summary", len(timeline), "line", "A28", args.metric)
    with output.open("xb") as target:
        target.write(buffer.getbuffer())
    return {"included": len(records), "excluded": len(rejected), "total": float(total),
            "categories": len(category), "dates": len(timeline)}


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--input", required=True, type=Path)
    parser.add_argument("--sheet")
    parser.add_argument("--header-row", type=int, default=1)
    parser.add_argument("--category")
    parser.add_argument("--metric")
    parser.add_argument("--rate", action="store_true")
    parser.add_argument("--date")
    parser.add_argument("--output", required=True, type=Path)
    args = parser.parse_args()
    try:
        if args.output.suffix.lower() != ".xlsx" or args.output.exists() or args.output.is_symlink():
            raise ValueError("Choose a fresh .xlsx output path.")
        if args.rate:
            if args.category or args.metric or args.date or args.sheet or args.header_row != 1:
                raise ValueError("Rate mode takes only a KPI JSON input and a new workbook path.")
            from rate_dashboard import write_rates
            print(json.dumps(write_rates(args.input, args.output)))
            return
        if not args.category or not args.metric:
            raise ValueError("Specify both category and metric for additive measures.")
        table = read_table(args.input, args.sheet, args.header_row)
        accepted, excluded = read_rows(table, args.category, args.metric, args.date)
        print(json.dumps(write_dashboard(args.output, accepted, excluded, args)))
    except (OSError, ValueError, BadZipFile) as error:
        parser.exit(2, f"Dashboard could not be built. {error}\n")


if __name__ == "__main__":
    main()

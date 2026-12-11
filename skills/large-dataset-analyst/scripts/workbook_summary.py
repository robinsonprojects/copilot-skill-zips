"""Write a compact values-only summary of a complete scan."""
from decimal import Decimal
from io import BytesIO
import re

from xlsxwriter import Workbook

CLEAN_XML = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\ufffe\uffff]")
STATS = ("count", "sum", "min", "max", "mean_6dp")
METRIC_HEADERS = ("Count", "Sum", "Minimum", "Maximum", "Mean (6 decimals)")


def numeric(value):
    if value is None or isinstance(value, int):
        return value
    exact = Decimal(value)
    # Keep the exact text when Excel cannot represent the available significant digits.
    digits = "".join(map(str, exact.as_tuple().digits)).rstrip("0")
    if len(digits) > 15:
        return value
    return float(exact)


def write_cell(sheet, row, column, value):
    if isinstance(value, str):
        sheet.write_string(row, column, CLEAN_XML.sub("\ufffd", value))
    elif value is not None:
        sheet.write_number(row, column, value)


def write_grid(sheet, first, headers, rows, widths, accent, filters=False):
    for column, (header, width) in enumerate(zip(headers, widths)):
        sheet.set_column(column, column, width)
        sheet.write_string(first, column, header, accent)
    for row, values in enumerate(rows, first + 1):
        for column, value in enumerate(values):
            write_cell(sheet, row, column, value)
    if filters:
        sheet.autofilter(first, 0, first + len(rows), len(headers) - 1)
        sheet.freeze_panes(first + 1, 0)


def measure_cells(values):
    return tuple(numeric(values[key]) for key in STATS)


def save_summary(path, result, groups, batches):
    output = BytesIO()
    names = list(result["totals"])
    with Workbook(output, {"in_memory": True, "strings_to_formulas": False, "strings_to_urls": False}) as book:
        heading = book.add_format({"bold": True, "font_color": "#FFFFFF", "bg_color": "#173752"})
        sheets = {name: book.add_worksheet(name) for name in ("Summary", "Groups", "Batches", "Exclusions")}
        for sheet in sheets.values():
            sheet.hide_gridlines(2)

        summary = sheets["Summary"]
        summary.merge_range("A1:G1", "Large dataset analysis", heading)
        facts = [
            ("Source", result["source"]), ("Worksheet", result["worksheet"] or "CSV"),
            ("Header row", result["header_row"]), ("Coverage", "Complete selected table"),
            ("Reconciliation", "Passed"), ("Filters", " and ".join(result["filters"]) or "None"),
            ("Groups", result["group_status"].replace("_", " ")),
            ("Rows read", result["row_counts"]["rows_read"]), ("Included", result["row_counts"]["included"]),
            ("Filtered out", result["row_counts"]["filtered_out"]), ("Excluded", result["row_counts"]["excluded"]),
            ("Blank", result["row_counts"]["blank"]), ("Screening",result["screening"]),
        ]
        write_grid(summary, 2, ("Scope or count", "Value"), facts, [28, 38], heading)
        summary.set_row(15, 48, book.add_format({"text_wrap": True}))
        metric_rows = [(name, *measure_cells(values)) for name, values in result["totals"].items()]
        write_grid(summary, 16, ("Measure", *METRIC_HEADERS), metric_rows, [28, 38, 18, 18, 18, 22], heading)
        summary.merge_range("A22:G22", "Totals beyond 15 significant digits are preserved as text. Full decimal totals are available in the run output.")
        summary.merge_range("A23:G23", "Re-run on an updated input to refresh these values.")

        group_sheet = sheets["Groups"]
        group_fields = result["group_fields"] or ["Group"]
        group_rows = [(*entry["key"], name, *measure_cells(values))
                      for entry in groups for name, values in entry["totals"].items()]
        write_grid(group_sheet, 1, (*group_fields, "Measure", *METRIC_HEADERS), group_rows,
                   [26] * len(group_fields) + [24, 15, 20, 15, 15, 20], heading, filters=True)
        note = {
            "complete": "Blank group cells represent missing group values.",
            "not_requested": "Grouping was outside the requested scope.",
            "withheld_due_to_group_limit": "Grouped results withheld after reaching 1,000 groups. Overall analysis is complete.",
        }
        group_sheet.merge_range("A1:G1", note[result["group_status"]])

        batch_rows = [(
            item["first_row"], item["last_row"], item["row_counts"]["rows_read"],
            item["row_counts"]["included"], item["row_counts"]["filtered_out"],
            item["row_counts"]["excluded"], item["row_counts"]["blank"],
            *(numeric(item["totals"][name]["sum"]) for name in names),
        ) for item in batches]
        write_grid(sheets["Batches"], 0, ("First row", "Last row", "Rows read", "Included", "Filtered out",
                   "Excluded", "Blank", *(f"{name} sum" for name in names)), batch_rows,
                   [13, 13, 14, 14, 16, 13, 13, *([22] * len(names))], heading, filters=True)

        exclusion_rows = [(item["reason"], item["count"], ", ".join(map(str, item["first_rows"])))
                          for item in result["exclusions"]]
        write_grid(sheets["Exclusions"], 0, ("Primary reason", "Rows", "First source rows"),
                   exclusion_rows, [65, 14, 38], heading, filters=True)

    with path.open("xb") as target:
        target.write(output.getbuffer())

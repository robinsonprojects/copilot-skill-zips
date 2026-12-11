"""Compute full-stream totals and a row reconciliation for one selected dataset."""
from argparse import ArgumentParser
from collections import defaultdict
import csv
import hashlib
from dataclasses import dataclass, field
from datetime import date, datetime
from decimal import Decimal, InvalidOperation, localcontext
import json
from pathlib import Path
import re
from xml.etree.ElementTree import ParseError
from zipfile import BadZipFile

from table_stream import BAD_CELL, INVALID_TEXT, MAX_LOGICAL_ROWS, read_table

COUNT_KEYS = ("rows_read", "included", "filtered_out", "excluded", "blank")
MAX_GROUPS = 1000
GROUP_PREVIEW = 10
BATCH_PREVIEW = 10
DECIMAL_NUMBER = re.compile(r"[+-]?(?:[0-9]+(?:\.[0-9]*)?|\.[0-9]+)(?:[Ee][+-]?[0-9]{1,3})?\Z")
GROUP_LIMIT_NOTE = "Grouped results withheld after the 1,000-group limit. Overall totals and row counts still cover the complete selected table."


class RowIssue(ValueError):
    """Classify one record while allowing the scan to continue."""


def precise(value):
    if value is None:
        return None
    if not value:
        return "0"
    result = format(value, "f")
    return result.rstrip("0").rstrip(".") if "." in result else result


@dataclass
class Measure:
    count: int = 0
    total: Decimal = Decimal(0)
    smallest: Decimal | None = None
    largest: Decimal | None = None

    def add(self, value):
        self.count += 1
        self.total += value
        self.smallest = value if self.smallest is None else min(self.smallest, value)
        self.largest = value if self.largest is None else max(self.largest, value)

    def result(self):
        mean = (self.total / self.count).quantize(Decimal("0.000001")) if self.count else None
        return {"count": self.count, "sum": precise(self.total), "min": precise(self.smallest),
                "max": precise(self.largest), "mean_6dp": precise(mean)}


@dataclass
class Batch:
    first_row: int
    measures: list[Measure]
    counts: dict[str, int] = field(default_factory=lambda: dict.fromkeys(COUNT_KEYS, 0))

    def finish(self, last_row, names):
        return {"first_row": self.first_row, "last_row": last_row, "row_counts": self.counts,
                "totals": metric_results(names, self.measures)}


def metric_results(names, measures):
    return {name: measure.result() for name, measure in zip(names, measures)}


def read_number(value):
    if value is None or (isinstance(value, str) and not value.strip()):
        raise RowIssue("Missing measure")
    if type(value) not in {str, int, float}:
        raise RowIssue("Invalid measure")
    raw = str(value).strip()
    if len(raw) > 55 or not DECIMAL_NUMBER.fullmatch(raw):
        raise RowIssue("Invalid measure")
    value = Decimal(raw).normalize()
    if abs(value) >= 10**18 or value.as_tuple().exponent < -10:
        raise RowIssue("Measure outside numeric precision limits")
    return value


def label(value):
    if value is None:
        return ""
    if isinstance(value, datetime):
        value = value.date() if value.time() == datetime.min.time() else value
    if isinstance(value, date):
        value = value.isoformat()
    if isinstance(value, bool):
        value = "TRUE" if value else "FALSE"
    value = str(value).strip()
    if len(value) > 160 or INVALID_TEXT.search(value):
        raise RowIssue("Selected label is too long or contains unsupported characters")
    return value


def nonblank(value):
    return value is not None and (not isinstance(value, str) or bool(value.strip()))


@dataclass(frozen=True)
class Selection:
    measures: tuple[int, ...]
    groups: tuple[int, ...]
    conditions: tuple[tuple[int, str], ...]

    def evaluate(self, values):
        searched = (lookup(values, column) for column, _ in self.conditions)
        comparable = [label(value) for value in searched]
        if any(actual != expected for actual, (_, expected) in zip(comparable, self.conditions)):
            return None
        numbers = tuple(read_number(lookup(values, column)) for column in self.measures)
        keys = tuple(label(lookup(values, column)) or None for column in self.groups)
        return numbers, keys


def lookup(values, index):
    value = values[index] if index < len(values) else None
    if value is BAD_CELL:
        raise RowIssue("Formula or spreadsheet error in selected field")
    return value


def select(args, headers):
    positions = {heading: index for index, heading in enumerate(headers)}
    if not 1 <= len(args.measure) <= 3 or len(set(args.measure)) != len(args.measure):
        raise ValueError("Select one to three distinct measure headings.")
    if len(args.group) > 2 or len(set(args.group)) != len(args.group):
        raise ValueError("Select up to two distinct group headings.")
    if len(args.where) > 5:
        raise ValueError("Use up to five exact-value filters.")
    filters = []
    for item in args.where:
        heading, separator, value = item.partition("=")
        if not separator or not heading.strip() or len(value) > 160 or INVALID_TEXT.search(value):
            raise ValueError("Use each filter in exact Heading=value form.")
        filters.append((heading.strip(), value.strip()))
    if len({name for name, _ in filters}) != len(filters):
        raise ValueError("Use each filter heading at most once.")
    try:
        return Selection(tuple(positions[name] for name in args.measure),
                         tuple(positions[name] for name in args.group),
                         tuple((positions[name], value) for name, value in filters))
    except KeyError as error:
        raise ValueError(f"Unknown heading {error.args[0]!r}. Use an exact input column name.") from error


def measures(names):
    return [Measure() for _ in names]


def scope_shape(values, table):
    """Classify a whole record before applying field-level selection."""
    if not any(nonblank(value) for value in values):
        return "blank"
    if (table.rectangular and len(values) != len(table.headers)
            or any(nonblank(value) for value in values[len(table.headers):])):
        raise RowIssue("Row width does not match named headers")
    return None


def analyze(table, args):
    selected = select(args, table.headers)
    overall = measures(args.measure)
    counts = dict.fromkeys(COUNT_KEYS, 0)
    reasons = defaultdict(lambda: {"count": 0, "first_rows": []})
    grouped = {} if args.group else None
    group_status = "complete" if args.group else "not_requested"
    batches = []
    batch = Batch(args.header_row + 1, measures(args.measure))
    last = args.header_row

    for number, values in table.records:
        last = number
        if number - args.header_row > MAX_LOGICAL_ROWS:
            raise ValueError("The input exceeds the analysis row budget. Narrow the scope before running again.")
        if batch.counts["rows_read"] == args.batch_rows:
            batches.append(batch.finish(number - 1, args.measure))
            batch = Batch(number, measures(args.measure))

        try:
            status = scope_shape(values, table)
            if status is None:
                observation = selected.evaluate(values)
                status = "included" if observation is not None else "filtered_out"
        except RowIssue as error:
            status = "excluded"
            issue = reasons[str(error)]
            issue["count"] += 1
            if len(issue["first_rows"]) < 5:
                issue["first_rows"].append(number)

        if status == "included":
            values, key = observation
            for accumulator, partial, value in zip(overall, batch.measures, values):
                accumulator.add(value)
                partial.add(value)
            if grouped is not None:
                if key not in grouped and len(grouped) == MAX_GROUPS:
                    grouped = None
                    group_status = "withheld_due_to_group_limit"
                else:
                    if key not in grouped:
                        grouped[key] = measures(args.measure)
                    for accumulator, value in zip(grouped[key], values):
                        accumulator.add(value)

        for counter in (counts, batch.counts):
            counter["rows_read"] += 1
            counter[status] += 1

    if batch.counts["rows_read"]:
        batches.append(batch.finish(last, args.measure))

    groups = [{"key": key, "totals": metric_results(args.measure, results)}
              for key, results in sorted((grouped or {}).items(), key=lambda item: tuple(value or "" for value in item[0]))]
    if counts["rows_read"] != sum(counts[key] for key in COUNT_KEYS[1:]):
        raise ValueError("Overall row counts did not reconcile.")
    if any(sum(item["row_counts"][key] for item in batches) != counts[key] for key in COUNT_KEYS):
        raise ValueError("Batch counts did not reconcile.")
    if sum(item["count"] for item in reasons.values()) != counts["excluded"]:
        raise ValueError("Exclusion counts did not reconcile.")
    for name, measure in zip(args.measure, overall):
        if (sum(Decimal(item["totals"][name]["sum"]) for item in batches) != measure.total
                or measure.count != counts["included"]):
            raise ValueError("Measure totals did not reconcile.")
        if args.group and group_status == "complete":
            if (sum(Decimal(item["totals"][name]["sum"]) for item in groups) != measure.total
                    or sum(item["totals"][name]["count"] for item in groups) != measure.count):
                raise ValueError("Group summaries did not reconcile.")

    return {
        "coverage": "complete", "reconciled": True,
        "source": args.input.name, "worksheet": table.sheet, "header_row": args.header_row,
        "source_bytes": args.input.stat().st_size, "filters": args.where, "group_fields": args.group,
        "row_counts": counts, "totals": metric_results(args.measure, overall),
        "batch_count": len(batches), "group_count": len(groups) if group_status != "withheld_due_to_group_limit" else None,
        "group_status": group_status,
        "exclusions": [{"reason": reason, **detail} for reason, detail in reasons.items()],
    }, groups, batches


def preview(items, limit):
    if len(items) <= limit:
        return items
    return [*items[:limit - 2], *items[-2:]]


def file_snapshot(path):
    stat = path.stat()
    return stat.st_dev, stat.st_ino, stat.st_size, stat.st_mtime_ns


def verify_screening(args, source):
    path = args.screening_report
    if not path:
        return None
    if (path.is_symlink() or path.stat().st_size > 500000 or args.input.suffix.lower() != ".csv"
            or args.header_row != 1):
        raise ValueError("Use the unchanged approved CSV and matching JSON report.")
    def unique(pairs):
        data = dict(pairs)
        if len(data) != len(pairs):
            raise ValueError("Duplicate key in screening report.")
        return data

    report = json.loads(path.read_text(encoding="utf-8"), object_pairs_hook=unique)
    if (not isinstance(report,dict) or report.get("format") != "screened-csv-v1"
            or report.get("release_checks_passed") is not True or report.get("keys") != source.headers
            or any(type(report.get(k)) is not int or report[k] < 0 for k in (
                "rows_read", "blank_rows", "rows_reviewed", "output_rows", "projected_blank_rows",
                "approved_columns_blocked", "unexpected_columns"))
            or report["rows_read"] != report["blank_rows"] + report["output_rows"]
            or report["approved_columns_blocked"] or report.get("missing_approved_keys") != []
            or report.get("rows_reviewed") != report["output_rows"]):
        raise ValueError("Screening was incomplete or the column list differs.")
    columns = report.get("columns")
    if (not isinstance(columns, list) or any(not isinstance(c, dict) for c in columns)
            or len(columns) != len(source.headers) + report["unexpected_columns"]
            or sum(c.get("status") == "unexpected" for c in columns) != report["unexpected_columns"]
            or sorted(c.get("approved_key", "") for c in columns
                      if c.get("status") == "approved" and c.get("flags") == {}
                      and isinstance(c.get("approved_key"), str)) != sorted(source.headers)):
        raise ValueError("Screening column decisions do not reconcile.")
    digest = hashlib.sha256()
    with args.input.open("rb") as content:
        for chunk in iter(lambda: content.read(65536), b""):
            digest.update(chunk)
    if digest.hexdigest() != report.get("sha256"):
        raise ValueError("The CSV does not match the supplied screening report.")
    return report


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--input", required=True, type=Path)
    parser.add_argument("--sheet")
    parser.add_argument("--header-row", type=int, default=1)
    parser.add_argument("--measure", action="append", required=True)
    parser.add_argument("--group", action="append", default=[])
    parser.add_argument("--where", action="append", default=[])
    parser.add_argument("--batch-rows", type=int, default=50_000)
    parser.add_argument("--output", type=Path, help="An optional fresh summary XLSX. Without it, print a compact JSON handoff.")
    parser.add_argument("--screening-report", type=Path)
    args = parser.parse_args()
    try:
        if not 1000 <= args.batch_rows <= 100_000:
            raise ValueError("The row batch size must be between 1,000 and 100,000.")
        if args.output and (args.output.suffix.lower() != ".xlsx" or args.output.exists() or args.output.is_symlink()):
            raise ValueError("Choose a fresh .xlsx summary path.")
        before = file_snapshot(args.input)
        with localcontext() as context:
            context.prec = 60
            with read_table(args.input, args.sheet, args.header_row) as source:
                screening = verify_screening(args, source)
                summary, groups, batches = analyze(source, args)
                if screening:
                    if (summary["row_counts"]["rows_read"] != screening["output_rows"]
                            or summary["row_counts"]["blank"] != screening.get("projected_blank_rows")):
                        raise ValueError("Projected row counts differ from the screening report.")
                    summary["screening"] = "Matched CSV digest, fields and counts"
                else:
                    summary["screening"] = ("No report supplied. Includes hidden and filtered rows." if source.sheet
                                             else "No screening report supplied.")
        if before != file_snapshot(args.input):
            raise ValueError("The source file changed during analysis. Retry with a stable copy.")
        if args.output:
            from workbook_summary import save_summary

            save_summary(args.output, summary, groups, batches)
            summary["workbook"] = args.output.name
        if summary["group_status"] == "withheld_due_to_group_limit":
            summary["group_note"] = GROUP_LIMIT_NOTE
        summary["groups_preview"] = preview(groups, GROUP_PREVIEW)
        summary["batches_preview"] = preview(batches, BATCH_PREVIEW)
        summary["preview_truncated"] = {"groups": len(groups) > GROUP_PREVIEW, "batches": len(batches) > BATCH_PREVIEW}
        print(json.dumps(summary, ensure_ascii=True))
    except (OSError, ValueError, KeyError, ImportError, InvalidOperation, csv.Error, BadZipFile, ParseError) as error:
        parser.exit(2, f"Analysis could not complete. {error}\n")


if __name__ == "__main__":
    main()

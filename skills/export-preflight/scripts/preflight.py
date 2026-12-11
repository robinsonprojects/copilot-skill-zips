"""Scan an approved tabular input and project only allowlisted dashboard fields."""
import argparse
import hashlib
from xml.sax import SAXException
from xml.etree.ElementTree import ParseError
from collections import Counter
import csv
from datetime import date
from decimal import Decimal, InvalidOperation, localcontext
import json
import os
from pathlib import Path
import re
from tempfile import TemporaryDirectory
from zipfile import BadZipFile

from tabular_input import UNSUPPORTED_CELL, read_table, text_value

ID_HEADER = re.compile(
    r"\b(id|identifier|mrn|ssn|sin|dob|email|e mail|phone|telephone|mobile|address|postcode|postal code|zip code|"
    r"username|patient|passport|license number|account number|birth date|date of birth|full name|first name|last name|"
    r"given name|surname|national insurance|medical record|ip address)\b"
)
CAMEL_SPLIT = re.compile(r"(?<=[a-z0-9])(?=[A-Z])|(?<=[A-Z])(?=[A-Z][a-z])")
PATTERNS = {
    "email_like": re.compile(r"(?i)[\w.+-]+@[\w.-]+\.[a-z]{2,}"),
    "phone_like": re.compile(r"(?<!\w)(?:\+1[ .-]?)?(?:\(\d{3}\)[ .-]?|\d{3}[ .-])\d{3}[ .-]\d{4}(?!\w)"),
    "ssn_like": re.compile(r"(?<!\d)\d{3}-\d{2}-\d{4}(?!\d)"),
    "labeled_identifier_like": re.compile(
        r"(?i)\b(?:mrn|ssn|dob|patient\s*id|member\s*id|record\s*id|date of birth)\s*[:=#-]\s*\S"
    ),
}
SAFE_KEY = re.compile(r"[A-Za-z][A-Za-z0-9_-]{0,63}")
NUMERIC = re.compile(r"[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[Ee][+-]?\d+)?")


STREAM_NUMBER = re.compile(r"[+-]?(?:[0-9]+(?:\.[0-9]*)?|\.[0-9]+)(?:[Ee][+-]?[0-9]{1,3})?")


def identifier_header(header):
    words = re.sub(r"[^a-z0-9]+", " ", CAMEL_SPLIT.sub(" ", header).casefold()).strip()
    return words == "name" or ID_HEADER.search(words) is not None


def read_policy(path):
    if path.stat().st_size > 80_000:
        raise ValueError("The field policy exceeds its size limit.")
    policy = json.loads(path.read_text(encoding="utf-8-sig"), object_pairs_hook=unique_keys)
    if not isinstance(policy, dict) or set(policy) != {"columns"} or not isinstance(policy["columns"], list):
        raise ValueError("The policy requires a columns list.")
    seen_headers, seen_keys = set(), set()
    for field in policy["columns"]:
        if not isinstance(field, dict) or set(field) != {"header", "key", "label", "type"}:
            raise ValueError("Each policy entry requires header, key, label and type.")
        if not all(isinstance(value, str) and value.strip() for value in field.values()):
            raise ValueError("Policy entries must be nonblank text.")
        if not SAFE_KEY.fullmatch(field["key"]) or field["key"] in seen_keys or field["key"] in {"constructor", "prototype"}:
            raise ValueError("Dashboard field keys must be unique safe identifiers.")
        if field["header"] in seen_headers or len(field["header"]) > 160 or len(field["label"]) > 100:
            raise ValueError("Use unique source headers and short display labels.")
        if field["type"] not in {"text", "number", "date"}:
            raise ValueError("Approved field types are text, number and date.")
        if identifier_header(field["key"]) or identifier_header(field["label"]) or any(
            pat.search(field["label"]) for pat in PATTERNS.values()
        ):
            raise ValueError("A dashboard key or label resembles an identifier. Use an approved neutral label.")
        seen_headers.add(field["header"])
        seen_keys.add(field["key"])
    if len(seen_headers) > 256:
        raise ValueError("A field policy supports at most 256 columns.")
    return policy["columns"]


def unique_keys(items):
    values = dict(items)
    if len(items) != len(values):
        raise ValueError("The field policy has duplicate object keys.")
    return values


def dashboard_value(value, kind):
    if value in (None, ""):
        return None
    visible = text_value(value)
    if kind == "text":
        if len(visible) > 160 or "\n" in visible or "\r" in visible:
            raise ValueError("Use short, single-line labels. Review narrative text upstream.")
        return visible
    if kind == "number":
        if not NUMERIC.fullmatch(visible):
            raise ValueError("Numeric fields need plain, finite numbers.")
        try:
            number = Decimal(visible)
            if not number.is_finite() or abs(number) > 9e15:
                raise ValueError("Numeric field exceeds the dashboard's supported range.")
            if number == number.to_integral_value():
                return int(number)
            converted = float(number)
            if not converted:
                raise ValueError("Numeric field is too small for a dashboard number.")
            return converted
        except InvalidOperation:
            raise ValueError("Invalid numeric field.") from None
    if len(visible) != 10 or date.fromisoformat(visible).isoformat() != visible:
        raise ValueError("Dates must use YYYY-MM-DD.")
    return visible


def preflight(table, fields):
    selected = {field["header"]: field for field in fields}
    approved = {field["header"]: [] for field in fields}
    missing = [field["key"] for field in fields if field["header"] not in table.headers]
    findings = []
    blocked = 0
    for index, header in enumerate(table.headers, 1):
        field = selected.get(header)
        flags = Counter()
        if identifier_header(header):
            flags["identifier_header"] = 1
        if any(pattern.search(header) for pattern in PATTERNS.values()):
            flags["identifier_like_header_value"] = 1
        for _, row in table.rows:
            value = row[header]
            if value is UNSUPPORTED_CELL:
                flags["formula_or_error"] += 1
                continue
            for kind, pattern in PATTERNS.items():
                if pattern.search(text_value(value)):
                    flags[kind] += 1
            if field:
                try:
                    approved[header].append(dashboard_value(value, field["type"]))
                except (ValueError, OverflowError):
                    flags["outside_approved_type_or_shape"] += 1
        if field and flags:
            blocked += 1
        entry = {"column": index, "status": "flagged" if field and flags else ("approved" if field else "unexpected"),
                 "flags": dict(flags)}
        if field:
            entry["approved_key"] = field["key"]
        findings.append(entry)
    report = {
        "rows_reviewed": len(table.rows), "unexpected_columns": sum(col["status"] == "unexpected" for col in findings),
        "approved_columns_blocked": blocked, "missing_approved_keys": missing, "columns": findings,
        "release_checks_passed": bool(fields) and not blocked and not missing,
        "scope": "Pattern screening only. Review the extract for names, contextual identifiers and audience suitability.",
    }
    projection = None
    if report["release_checks_passed"]:
        projection = {
            "columns": [{key: field[key] for key in ("key", "label", "type")} for field in fields],
            "rows": [{field["key"]: approved[field["header"]][i] for field in fields} for i in range(len(table.rows))],
        }
    return report, projection


def write_json(path, contents):
    with TemporaryDirectory(dir=path.parent) as folder:
        ready = Path(folder) / "output.json"
        with ready.open("w", encoding="utf-8") as stream:
            json.dump(contents, stream, indent=2, ensure_ascii=False, allow_nan=False)
            stream.write("\n")
        os.link(ready, path)


def stream_extract(args):
    from table_stream import read_table as stream_table, BAD_CELL, MAX_LOGICAL_ROWS, MAX_FILE_BYTES
    fields = read_policy(args.policy)
    if len({f["key"].casefold() for f in fields}) != len(fields):
        raise ValueError("Streaming field keys must be unique ignoring case.")
    if not fields:
        raise ValueError("Streaming analysis needs at least one approved column.")
    if args.input.is_symlink():
        raise ValueError("Supply a regular source.")
    before = args.input.stat()
    with TemporaryDirectory(dir=args.dataset.parent) as folder:
        ready = Path(folder) / "approved.csv"
        with stream_table(args.input, args.sheet, args.header_row) as table, ready.open("x", encoding="utf-8", newline="") as handle:
            writer = csv.writer(handle)
            keys = [f["key"] for f in fields]
            writer.writerow(keys)
            positions = {f["header"]:f for f in fields}
            headers = table.headers
            missing = [f["key"] for f in fields if f["header"] not in headers]
            flags = [Counter() for _ in headers]
            for header, counts in zip(headers, flags):
                if identifier_header(header):
                    counts["identifier_header"] += 1
                if any(p.search(header) for p in PATTERNS.values()):
                    counts["identifier_like_header_value"] += 1
            read = blank = empty = 0
            for number, values in table.records:
                read += 1
                if read > MAX_LOGICAL_ROWS:
                    raise ValueError("Input exceeds the full streaming budget.")
                if not any(v is not None and str(v).strip() for v in values):
                    blank += 1
                    continue
                if ((table.rectangular and len(values) != len(headers))
                        or any(v is not None and str(v).strip() for v in values[len(headers):])):
                    raise ValueError(f"Unexpected field count at source row {number}.")
                row = {}
                for i, header in enumerate(headers):
                    v = values[i] if i < len(values) else None
                    if v is BAD_CELL:
                        flags[i]["formula_or_error"] += 1
                        continue
                    raw = text_value(v)
                    for reason, pattern in PATTERNS.items():
                        if pattern.search(raw):
                            flags[i][reason] += 1
                    f = positions.get(header)
                    if f:
                        if f["type"] == "text" and raw.lstrip().startswith(("=", "+", "-", "@")):
                            flags[i]["spreadsheet_sensitive_text"] += 1
                        try:
                            if f["type"] == "number" and raw:
                                if len(raw) > 55 or not STREAM_NUMBER.fullmatch(raw):
                                    raise ValueError()
                                with localcontext() as context:
                                    context.prec = 60
                                    number = Decimal(raw).normalize()
                                if number.copy_abs() >= 10**18 or number.as_tuple().exponent < -10:
                                    raise ValueError()
                            else:
                                dashboard_value(v, f["type"])
                            row[f["key"]] = raw
                        except (ValueError, ArithmeticError):
                            flags[i]["outside_approved_type_or_shape"] += 1
                projected = [row.get(k, "") for k in keys]
                empty += int(not any(v.strip() for v in projected))
                writer.writerow(projected)
                if read % 2048 == 0 and handle.tell() > MAX_FILE_BYTES:
                    raise ValueError("Approved output exceeds the analyst file budget.")
        after = args.input.stat()
        if (before.st_dev,before.st_ino,before.st_size,before.st_mtime_ns) != (after.st_dev,after.st_ino,after.st_size,after.st_mtime_ns):
            raise ValueError("The input changed during screening.")
        if ready.stat().st_size > MAX_FILE_BYTES:
            raise ValueError("Approved output exceeds the analyst file budget.")
        columns = []
        for i,(header,counts) in enumerate(zip(headers,flags),1):
            entry = {"column":i,"flags":dict(counts),"status":"unexpected"}
            if header in positions:
                entry.update(approved_key=positions[header]["key"],status="flagged" if counts else "approved")
            columns.append(entry)
        blocked = sum(c["status"]=="flagged" for c in columns)
        report = {"format":"screened-csv-v1","rows_read":read,"blank_rows":blank,"rows_reviewed":read-blank,
                  "unexpected_columns":len(headers)-len(positions)+len(missing),"columns":columns,
                  "approved_columns_blocked":blocked,"missing_approved_keys":missing,
                  "release_checks_passed":not blocked and not missing,"keys":keys,
                  "hidden_policy":"Reject hidden Excel rows and columns","scope":"Pattern checks only. Check audience and context."}
        if blocked or missing:
            write_json(args.report, report)
            raise ValueError("Extract withheld. See the screening report.")
        with ready.open("rb") as source:
            digest = hashlib.sha256()
            for chunk in iter(lambda: source.read(65536), b""):
                digest.update(chunk)
        report.update(output_rows=read-blank,projected_blank_rows=empty,sha256=digest.hexdigest())
        written = Path(folder) / "report.json"
        written.write_text(json.dumps(report,indent=2), encoding="utf-8")
        os.link(written, args.report)
        try:
            os.link(ready,args.dataset)
        except OSError:
            if args.report.samefile(written):
                args.report.unlink()
            raise
    print("Full screening completed. Use the approved CSV and matching report for analysis.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ("input", "policy", "report"):
        parser.add_argument("--" + name, type=Path, required=True)
    parser.add_argument("--dataset", type=Path)
    parser.add_argument("--sheet")
    parser.add_argument("--header-row", type=int, default=1)
    parser.add_argument("--stream", action="store_true", help="Screen the full table for a CSV handoff")
    args = parser.parse_args()
    try:
        if args.stream:
            if (not args.dataset or args.dataset.suffix.lower() != ".csv" or args.report.suffix.lower() != ".json"
                    or any(p.exists() or p.is_symlink() or not p.parent.is_dir() for p in [args.report,args.dataset])):
                raise ValueError("Use fresh .csv and .json paths in existing directories.")
            stream_extract(args)
            return
        outputs = [path for path in (args.report, args.dataset) if path is not None]
        if len({path.resolve() for path in outputs}) != len(outputs) or any(
            path.exists() or path.is_symlink() or not path.parent.is_dir() or path.suffix.lower() != ".json" for path in outputs
        ):
            raise ValueError("Use separate new .json paths for the report and dataset.")
        report, projection = preflight(read_table(args.input, args.sheet, args.header_row), read_policy(args.policy))
        report["dataset_requested"] = bool(args.dataset)
        write_json(args.report, report)
        if args.dataset:
            if projection is None:
                raise ValueError("The approved-field extract was blocked. Review the diagnostics and rerun with approved, clean fields.")
            write_json(args.dataset, projection)
        print("Wrote the preflight report and approved dataset." if args.dataset else "Wrote the preflight report.")
    except ValueError as error:
        parser.exit(2, f"Input error: {error}\n")
    except (OSError, BadZipFile, ImportError, csv.Error, ParseError, SAXException, KeyError):
        parser.exit(2, "Input error: A supplied file or an output path was unavailable or invalid.\n")


if __name__ == "__main__":
    main()

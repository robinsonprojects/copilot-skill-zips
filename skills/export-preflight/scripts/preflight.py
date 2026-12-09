"""Scan an approved tabular input and project only allowlisted dashboard fields."""
import argparse
from collections import Counter
import csv
from datetime import date
from decimal import Decimal, InvalidOperation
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
    if len(seen_headers) > 80:
        raise ValueError("A field policy supports at most 80 columns.")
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


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ("input", "policy", "report"):
        parser.add_argument("--" + name, type=Path, required=True)
    parser.add_argument("--dataset", type=Path)
    parser.add_argument("--sheet")
    parser.add_argument("--header-row", type=int, default=1)
    args = parser.parse_args()
    try:
        outputs = [path for path in (args.report, args.dataset) if path is not None]
        if len({path.resolve() for path in outputs}) != len(outputs) or any(
            path.exists() or path.suffix.lower() != ".json" for path in outputs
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
    except (OSError, BadZipFile, ImportError, csv.Error):
        parser.exit(2, "Input error: A supplied file or an output path was unavailable or invalid.\n")


if __name__ == "__main__":
    main()

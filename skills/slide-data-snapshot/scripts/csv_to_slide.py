"""Convert an explicitly mapped CSV snapshot to a dashboard slide; no third-party packages."""
import argparse
import csv
from decimal import Decimal, InvalidOperation
import hashlib
import json
from pathlib import Path


def convert(path, label, group, value, aggregate, title, unit, source_label):
    raw = Path(path).read_bytes()
    groups = {}
    rows = []
    with Path(path).open(encoding="utf-8-sig", newline="") as stream:
        reader = csv.DictReader(stream)
        headers = reader.fieldnames or []
        if len(headers) != len(set(headers)):
            raise ValueError("Duplicate CSV headers are ambiguous")
        if not {label, group, value}.issubset(headers):
            raise ValueError("Mapped columns are missing; detected: " + ", ".join(headers))
        for line, row in enumerate(reader, 2):
            if None in row or any(v is None for v in row.values()):
                raise ValueError(f"CSV row {line} has an inconsistent column count")
            name, category, raw_value = (row[k].strip() for k in (label, group, value))
            if not name or not category or not raw_value:
                raise ValueError(f"CSV row {line} has a missing mapped value; no imputation was applied")
            try:
                amount = Decimal(raw_value)
            except InvalidOperation:
                raise ValueError(f"CSV row {line}: value must be an unformatted number") from None
            if not amount.is_finite() or amount < 0:
                raise ValueError(f"CSV row {line}: value must be finite and nonnegative")
            key = (name, category)
            if aggregate == "none" and key in groups:
                raise ValueError(f"CSV row {line}: duplicate label/group; choose sum explicitly or supply a unique grain")
            groups[key] = groups.get(key, Decimal(0)) + amount
            rows.append(row)
    if not rows:
        raise ValueError("CSV contains no data rows")
    output_rows = []
    for (name, category), amount in groups.items():
        numeric = float(amount)
        if not (-1e308 < numeric < 1e308):
            raise ValueError("Values exceed supported numeric range")
        if amount != 0 and numeric == 0:
            raise ValueError("A nonzero value is too small for the numeric runtime; no zero replacement was applied")
        output_rows.append({"label": name, "group": category, "value": numeric})
    digest = hashlib.sha256(raw).hexdigest()
    config = {"version": 1, "title": title, "status": "Source snapshot — review before use", "sources": [source_label + " · SHA-256 " + digest], "slides": [{"id": "snapshot", "type": "dashboard", "title": title, "body": "A static snapshot. Select a group to explore the values.", "group_label": group, "value_label": "Sum of displayed values", "unit": unit, "notes": f"Input grain must be confirmed by the author. Source rows: {len(rows)}; displayed rows: {len(output_rows)}; aggregation: {aggregate}. Only the three mapped columns are included. No live refresh.", "rows": output_rows}]}
    report = {"input_rows": len(rows), "output_rows": len(output_rows), "aggregate": aggregate, "mapping": {"label": label, "group": group, "value": value}, "total_decimal": str(sum(groups.values())), "sha256": digest, "source": source_label, "omitted_columns": [h for h in headers if h not in (label, group, value)]}
    return config, report


def main():
    p = argparse.ArgumentParser(description=__doc__)
    for name in ("input", "label", "group", "value", "title", "unit", "source-label", "output", "report"):
        p.add_argument("--" + name, required=True)
    p.add_argument("--aggregate", choices=("none", "sum"), default="none")
    a = p.parse_args()
    try:
        source_path, output_path, report_path = (Path(x).resolve() for x in (a.input, a.output, a.report))
        if source_path in (output_path, report_path):
            raise ValueError("Output and report paths must not overwrite the source CSV")
        if output_path == report_path:
            raise ValueError("Output JSON and quality report require separate paths")
        config, report = convert(a.input, a.label, a.group, a.value, a.aggregate, a.title, a.unit, a.source_label)
        payload = json.dumps(config, ensure_ascii=False, indent=2, allow_nan=False) + "\n"
        summary = json.dumps(report, ensure_ascii=False, indent=2) + "\n"
        created = []
        try:
            with Path(a.output).open("x", encoding="utf-8") as data:
                created.append(Path(a.output))
                with Path(a.report).open("x", encoding="utf-8") as audit:
                    created.append(Path(a.report))
                    data.write(payload)
                    audit.write(summary)
        except OSError:
            for fresh in created:
                fresh.unlink(missing_ok=True)
            raise
        print(json.dumps(report))
    except (ValueError, OSError, csv.Error) as exc:
        p.exit(2, "Snapshot failed: " + str(exc) + "\n")


if __name__ == "__main__":
    main()

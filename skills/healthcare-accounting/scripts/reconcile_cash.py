"""Compare normalized USD remittance, bank and GL settlement cash."""
import argparse
import csv
from datetime import date
import json
from pathlib import Path
import re
import sys

SOURCES = ("remit", "bank", "gl")
COMMON = ["entity", "currency", "settlement_id", "row_ref", "date"]
FIELDS = {
    "remit": ["claim_paid", "provider_adjustment"],
    "bank": ["cash"],
    "gl": ["cash"],
}
ALIAS = re.compile(r"[A-Za-z0-9][A-Za-z0-9_.-]{0,63}")
AMOUNT = re.compile(r"-?[0-9]{1,12}(?:\.[0-9]{1,2})?")
ISO_DATE = re.compile(r"[0-9]{4}-[0-9]{2}-[0-9]{2}")


def parse_date(value):
    if not ISO_DATE.fullmatch(value):
        raise ValueError("date must use YYYY-MM-DD")
    return date.fromisoformat(value).isoformat()


def cents(value):
    if not AMOUNT.fullmatch(value):
        raise ValueError("amounts must be plain signed decimals with at most two decimal places")
    whole, _, fraction = value.lstrip("-").partition(".")
    amount = int(whole) * 100 + int(fraction.ljust(2, "0"))
    return -amount if value.startswith("-") else amount


def dollars(amount):
    if amount is None:
        return None
    whole, fraction = divmod(abs(amount), 100)
    sign = "-" if amount < 0 else ""
    return f"{sign}{whole}.{fraction:02d}"


def totals(rows, source):
    amounts = {
        field: sum(row["amounts"][field] for row in rows)
        for field in FIELDS[source]
    }
    return {
        "row_count": len(rows),
        **{field: dollars(amount) for field, amount in amounts.items()},
        "net_cash": dollars(sum(amounts.values())),
    }


def read_rows(path, source):
    rows = []
    seen_refs = set()
    fields = FIELDS[source]
    try:
        with path.open(encoding="utf-8-sig", newline="") as stream:
            reader = csv.reader(stream, strict=True)
            if next(reader, None) != COMMON + fields:
                raise ValueError("unexpected header or empty file; use the documented column order")
            for values in reader:
                line = reader.line_num
                try:
                    if len(values) != len(COMMON) + len(fields):
                        raise ValueError("incorrect column count or blank row")
                    entity, currency, settlement, row_ref, raw_date, *amounts = values
                    if currency != "USD":
                        raise ValueError("currency must be USD")
                    if any(not ALIAS.fullmatch(value) for value in (entity, settlement, row_ref)):
                        raise ValueError("invalid entity, settlement ID or row reference alias")
                    key = (entity, row_ref)
                    if key in seen_refs:
                        raise ValueError("duplicate row reference within entity and source")
                    row = {
                        "key": (entity, settlement),
                        "line": line,
                        "row_ref": row_ref,
                        "date": parse_date(raw_date),
                        "amounts": {field: cents(value) for field, value in zip(fields, amounts)},
                    }
                except ValueError as error:
                    raise ValueError(f"row {line}: {error}") from None
                seen_refs.add(key)
                rows.append(row)
    except (OSError, UnicodeError):
        raise ValueError(f"{source}: could not read a UTF-8 CSV") from None
    except csv.Error:
        raise ValueError(f"{source}: malformed CSV") from None
    except ValueError as error:
        raise ValueError(f"{source}: {error}") from None
    return rows


def settlement_report(key, legs, cutoff):
    source_reports = {}
    net = {}
    observed_dates = []
    for source in SOURCES:
        rows = legs.get(source, [])
        source_reports[source] = None
        net[source] = None
        if rows:
            source_reports[source] = {
                **totals(rows, source),
                "rows": [{field: row[field] for field in ("line", "row_ref", "date")} for row in rows],
            }
            net[source] = sum(sum(row["amounts"].values()) for row in rows)
            observed_dates.extend(row["date"] for row in rows)

    comparisons = {
        "bank_minus_expected": ("bank", "remit"),
        "gl_minus_bank": ("gl", "bank"),
        "gl_minus_expected": ("gl", "remit"),
    }
    differences = {}
    flags = []
    for name, (left, right) in comparisons.items():
        delta = None
        if net[left] is not None and net[right] is not None:
            delta = net[left] - net[right]
        differences[name] = dollars(delta)
        if delta:
            flags.append(name + "_difference")
    flags.extend("missing_" + source for source in SOURCES if net[source] is None)
    if max(observed_dates) > cutoff:
        flags.append(
            "all_observed_dates_after_cutoff" if min(observed_dates) > cutoff else "crosses_cutoff"
        )
    entity, settlement = key
    return {
        "entity": entity,
        "settlement_id": settlement,
        "sources": source_reports,
        "differences": differences,
        "flags": flags,
    }


def reconcile(paths, cutoff):
    inputs = {}
    grouped = {}
    seen_files = set()
    for source, path in paths.items():
        if path.is_symlink() or not path.is_file():
            raise ValueError(f"{source}: supply a regular CSV file")
        try:
            info = path.stat()
        except OSError:
            raise ValueError(f"{source}: could not inspect the input file") from None
        identity = (info.st_dev, info.st_ino)
        if identity in seen_files:
            raise ValueError(f"{source}: the three sources must be distinct files")
        seen_files.add(identity)
        rows = read_rows(path, source)
        inputs[source] = totals(rows, source)
        for row in rows:
            by_source = grouped.setdefault(row["key"], {})
            by_source.setdefault(source, []).append(row)
    if not grouped:
        raise ValueError("the three input files contain no data rows")
    settlements = [settlement_report(key, legs, cutoff) for key, legs in sorted(grouped.items())]
    return {
        "currency": "USD",
        "cutoff": cutoff,
        "input_totals": inputs,
        "settlement_count": len(settlements),
        "settlements_with_flags": sum(bool(row["flags"]) for row in settlements),
        "settlements": settlements,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for source in SOURCES:
        parser.add_argument(f"--{source}", type=Path, required=True)
    parser.add_argument("--cutoff", required=True, metavar="YYYY-MM-DD")
    args = parser.parse_args()
    try:
        cutoff = parse_date(args.cutoff)
        report = reconcile({source: getattr(args, source) for source in SOURCES}, cutoff)
    except ValueError as error:
        print(f"Reconciliation stopped: {error}", file=sys.stderr)
        return 2
    print(json.dumps(report, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

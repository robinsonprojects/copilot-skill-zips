"""Calculate a record-based binary rate from one local CSV with a strict review policy."""
import argparse
import csv
import json
from collections import defaultdict
from dataclasses import dataclass
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path


MAX_BYTES = 5_000_000
MAX_ROWS = 100_000


@dataclass
class Counts:
    eligible: int = 0
    successes: int = 0
    unknown_outcomes: int = 0
    blocked: bool = False

    def result(self):
        rate = None
        if self.blocked or self.unknown_outcomes:
            status = "review required"
        elif not self.eligible:
            status = "zero denominator"
        else:
            status = "ready"
            precise = Decimal(100) * self.successes / self.eligible
            rate = str(precise.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP))
        return {
            "known_eligible": self.eligible,
            "known_met": self.successes,
            "unknown_outcomes": self.unknown_outcomes,
            "status": status,
            "rate_percent": rate,
        }


def load_csv(path, required):
    if path.stat().st_size > MAX_BYTES:
        raise ValueError("The CSV exceeds the 5 MB helper input limit.")
    with path.open(encoding="utf-8-sig", newline="") as stream:
        reader = csv.reader(stream, strict=True)
        header = next(reader, [])
        if len(header) != len(set(header)) or any(not column.strip() for column in header):
            raise ValueError("CSV headers must be unique and nonblank.")
        if any(field not in header for field in required):
            raise ValueError("One or more requested columns are missing.")
        rows = []
        for index, row in enumerate(reader, 1):
            if len(row) != len(header):
                raise ValueError(f"CSV data row {index} has the wrong number of fields.")
            if index > MAX_ROWS:
                raise ValueError("The CSV exceeds the 100,000 data-row helper limit.")
            rows.append((index, row))
    return header, rows


def audit(args):
    required = [args.key, args.eligible, args.outcome]
    if args.group:
        required.append(args.group)
    if len(required) != len(set(required)):
        raise ValueError("Key, eligibility, outcome and optional group must be different columns.")
    header, rows = load_csv(args.csv, required)
    key_col, eligible_col, outcome_col = (header.index(name) for name in required[:3])
    group_col = header.index(args.group) if args.group else None
    groups = defaultdict(Counts)
    overall = Counts()
    keyed = defaultdict(list)
    issues = []
    collapsed, quarantined = 0, 0

    specified = {row[group_col].strip() for _, row in rows} if group_col is not None else set()
    unspecified = "Unspecified group"
    while unspecified in specified:
        unspecified += " (blank)"

    def group(row):
        return row[group_col].strip() or unspecified if group_col is not None else "All records"

    def issue(selected, reason):
        indices = [index for index, _row in selected]
        issues.append({"data_rows": indices, "reason": reason})
        overall.blocked = True
        for _index, row in selected:
            groups[group(row)].blocked = True

    for index, row in rows:
        groups[group(row)]
        if identifier := row[key_col].strip():
            keyed[identifier].append((index, row))
        else:
            quarantined += 1
            issue([(index, row)], "Missing record key")

    for record in keyed.values():
        index, row = record[0]
        if len(record) > 1:
            if args.collapse_identical and all(other == row for _, other in record[1:]):
                collapsed += len(record) - 1
            else:
                quarantined += len(record)
                issue(record, "Repeated record key needs review")
                continue
        eligible = row[eligible_col].strip().casefold()
        if eligible == "no":
            continue
        if eligible != "yes":
            issue([(index, row)], "Unknown or invalid eligibility")
            continue
        current = groups[group(row)]
        current.eligible += 1
        overall.eligible += 1
        outcome = row[outcome_col].strip().casefold()
        if outcome == "yes":
            current.successes += 1
            overall.successes += 1
        elif outcome != "no":
            current.unknown_outcomes += 1
            overall.unknown_outcomes += 1
            issues.append({"data_rows": [index], "reason": "Unknown or invalid eligible outcome"})
    return {
        "input_rows": len(rows),
        "distinct_nonblank_keys": len(keyed),
        "collapsed_rows": collapsed,
        "quarantined_rows": quarantined,
        "overall": overall.result(),
        "groups": {label: counts.result() for label, counts in sorted(groups.items())},
        "issues": issues,
    }


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("csv", type=Path, help="User-selected local UTF-8 CSV")
    cli.add_argument("--key", required=True)
    cli.add_argument("--eligible", required=True)
    cli.add_argument("--outcome", required=True)
    cli.add_argument("--group")
    cli.add_argument("--collapse-identical", action="store_true")
    cli.add_argument("--dashboard", type=Path, help="Fresh JSON for approved group labels and counts")
    args = cli.parse_args()
    try:
        result = audit(args)
        if args.dashboard:
            if (args.dashboard.suffix.lower() != ".json" or args.dashboard.is_symlink()
                    or not 1 <= len(result["groups"]) <= 24
                    or any(len(label) > 120 or not label.isprintable() for label in result["groups"])):
                raise ValueError("Choose a fresh JSON destination and 1 to 24 short, printable group names.")
            payload = {"format": "kpi-rate-v1", "groups": result["groups"], "overall": result["overall"]}
            with args.dashboard.open("x", encoding="utf-8") as target:
                json.dump(payload, target, indent=2)
        print(json.dumps(result, indent=2, ensure_ascii=True))
    except (OSError, ValueError, csv.Error) as error:
        cli.exit(2, f"Invalid rate input: {error}\n")


if __name__ == "__main__":
    main()

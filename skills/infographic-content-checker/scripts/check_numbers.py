"""Compare transcribed infographic numbers with supplied, source-linked numbers."""

import argparse
from decimal import Decimal, ROUND_HALF_UP
import json
from pathlib import Path
import re
import sys

CONTEXT_FIELDS = ("unit", "period", "population", "denominator")
DECIMAL = re.compile(r"-?[0-9]{1,16}(?:\.[0-9]{1,8})?")


def required_text(value, label):
    if not isinstance(value, str) or not value.strip() or len(value) > 350:
        raise ValueError(f"{label} must be nonempty text of at most 350 characters.")
    return " ".join(value.split())


def read_entry(value, label, expected=False):
    if value is None:
        return None
    fields = {"value", *CONTEXT_FIELDS}
    if expected:
        fields.add("source")
    if not isinstance(value, dict) or set(value) != fields:
        raise ValueError(f"{label} must have these fields: {', '.join(sorted(fields))}.")
    amount = value["value"]
    if not isinstance(amount, str) or not DECIMAL.fullmatch(amount):
        raise ValueError(f"{label} value must be a bounded decimal string.")
    entry = {key: required_text(value[key], f"{label} {key}") for key in fields - {"value"}}
    entry["value"] = Decimal(amount)
    return entry


def compare(claims):
    if not isinstance(claims, dict) or set(claims) != {"claims"}:
        raise ValueError("Supply one claims list.")
    records = claims["claims"]
    if not isinstance(records, list) or not 1 <= len(records) <= 500:
        raise ValueError("Supply 1–500 claims.")
    found_ids, output = set(), []
    for index, item in enumerate(records, start=1):
        if not isinstance(item, dict) or set(item) != {"id", "locator", "observed", "expected", "decimal_places"}:
            raise ValueError(f"Claim {index} must specify id, locator, observed, expected, and decimal_places.")
        claim_id = required_text(item["id"], f"Claim {index} ID")
        if claim_id in found_ids:
            raise ValueError(f"Claim {index} has a duplicate ID.")
        found_ids.add(claim_id)
        locator = required_text(item["locator"], f"Claim {index} graphic locator")
        places = item["decimal_places"]
        if type(places) is not int or not 0 <= places <= 8:
            raise ValueError(f"Claim {index} decimal_places must be an integer from 0 to 8.")
        observed = read_entry(item["observed"], f"Claim {index} observed")
        expected = read_entry(item["expected"], f"Claim {index} expected", expected=True)
        rounded = (expected["value"].quantize(Decimal(10) ** -places, rounding=ROUND_HALF_UP)
                   if expected else None)
        if observed is None or expected is None:
            status = "unresolved"
            reason = "The observed entry, approved source entry, or both are missing."
        else:
            context = [key for key in CONTEXT_FIELDS if observed[key].casefold() != expected[key].casefold()]
            if context:
                status = "context-mismatch"
                reason = "Review differing context: " + ", ".join(context) + "."
            elif observed["value"] != rounded:
                status = "value-mismatch"
                reason = "The observed number differs from the supplied source number after declared rounding."
            else:
                status = "matches"
                reason = "The transcribed number and context match the supplied source entry."
        output.append({
            "id": claim_id,
            "locator": locator,
            "status": status,
            "reason": reason,
            "observed_value": format(observed["value"], "f") if observed else None,
            "expected_display": format(rounded, f".{places}f") if rounded is not None else None,
            "source": expected["source"] if expected else None,
        })
    return output


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("claims", type=Path)
    args = parser.parse_args()
    try:
        with args.claims.open("rb") as stream:
            raw = stream.read(1_000_001)
        if len(raw) > 1_000_000:
            raise ValueError("Claim data exceeds 1 MB.")
        result = compare(json.loads(raw.decode("utf-8-sig")))
    except (OSError, ValueError, RecursionError) as exc:
        parser.exit(2, f"Claim validation failed. {exc}\n")
    json.dump(result, sys.stdout, indent=2)
    print()


if __name__ == "__main__":
    main()

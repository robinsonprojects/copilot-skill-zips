"""Compare a confirmed AP batch and write a review workpaper as JSON."""
import json
import re
import sys
from collections import defaultdict
from datetime import date
from decimal import Decimal, localcontext


MAX_INPUT_BYTES = 16 * 1024 * 1024
DECIMAL_TEXT = re.compile(r"[0-9]{1,12}(?:\.[0-9]{1,6})?")
ZERO = Decimal("0")
HUNDRED = Decimal("100")


class InvalidInput(ValueError):
    """A public-facing validation error without raw source values."""


def require(condition, path, expectation):
    if not condition:
        raise InvalidInput(f"{path}: {expectation}")


def record(value, path, fields):
    require(isinstance(value, dict), path, "expected an object")
    require(value.keys() == set(fields.split()), path, "fields must match the input contract")
    return value.copy()


def array(value, path):
    require(isinstance(value, list), path, "expected an array")
    return value


def string(value, path, limit=128):
    require(
        isinstance(value, str) and 0 < len(value) <= limit
        and value.isprintable() and value == value.strip(),
        path, "expected nonempty printable text without outer whitespace",
    )
    return value


def source_ref(value, path):
    return string(value, path, limit=512)


def decimal_text(value, path):
    require(
        isinstance(value, str) and DECIMAL_TEXT.fullmatch(value) is not None,
        path, "expected unsigned decimal text with up to 12 whole and 6 fractional digits",
    )
    return Decimal(value)


def optional(check, value, path):
    if value is None:
        return None
    return check(value, path)


def choice(value, path, options):
    require(isinstance(value, str) and value in options, path, f"expected one of {', '.join(options)}")
    return value


def currency(value, path):
    require(
        isinstance(value, str) and re.fullmatch(r"[A-Z]{3}", value) is not None,
        path, "expected a three-letter uppercase currency code",
    )
    return value


def date_text(value, path):
    require(
        isinstance(value, str) and re.fullmatch(r"[0-9]{4}-[0-9]{2}-[0-9]{2}", value) is not None,
        path, "expected a date in YYYY-MM-DD form",
    )
    try:
        date.fromisoformat(value)
    except ValueError:
        raise InvalidInput(f"{path}: expected a valid calendar date") from None
    return value


def validate_fields(row, path, check, *names):
    for name in names:
        row[name] = check(row[name], f"{path}.{name}")


def prior_quantity(row, path, name):
    row[name] = optional(decimal_text, row[name], f"{path}.{name}")
    row["prior_use_ref"] = optional(source_ref, row["prior_use_ref"], f"{path}.prior_use_ref")
    require(
        (row[name] is None) == (row["prior_use_ref"] is None),
        path, "provide both prior quantity and its source, or null for both",
    )


def parse_scope(value, path):
    row = record(value, path, "entity currency as_of batch_ref duplicate_history_ref duplicate_history_from")
    validate_fields(row, path, string, "entity")
    validate_fields(row, path, currency, "currency")
    validate_fields(row, path, date_text, "as_of")
    validate_fields(row, path, source_ref, "batch_ref")
    row["duplicate_history_ref"] = optional(source_ref, row["duplicate_history_ref"], f"{path}.duplicate_history_ref")
    row["duplicate_history_from"] = optional(date_text, row["duplicate_history_from"], f"{path}.duplicate_history_from")
    require(
        (row["duplicate_history_ref"] is None) == (row["duplicate_history_from"] is None),
        path, "provide both complete duplicate-history coverage and its start date, or null for both",
    )
    if row["duplicate_history_from"] is not None:
        require(row["duplicate_history_from"] <= row["as_of"], path, "history start cannot follow cutoff")
    return row


def parse_tolerance(value, path):
    row = record(value, path, "max_abs_unit max_percent source_ref")
    validate_fields(row, path, source_ref, "source_ref")
    for name in ("max_abs_unit", "max_percent"):
        row[name] = optional(decimal_text, row[name], f"{path}.{name}")
    require(row["max_abs_unit"] is not None or row["max_percent"] is not None, path, "provide a price threshold")
    return row


def parse_po(value, path):
    row = record(
        value, path,
        "po_number po_line_id vendor_id currency uom kind ordered_qty net_unit_price "
        "prior_invoiced_qty prior_use_ref batch_complete source_ref price_tolerance",
    )
    validate_fields(row, path, string, "po_number", "po_line_id", "vendor_id", "uom")
    validate_fields(row, path, currency, "currency")
    row["kind"] = choice(row["kind"], f"{path}.kind", ("goods", "service"))
    validate_fields(row, path, decimal_text, "ordered_qty", "net_unit_price")
    validate_fields(row, path, source_ref, "source_ref")
    prior_quantity(row, path, "prior_invoiced_qty")
    require(type(row["batch_complete"]) is bool, f"{path}.batch_complete", "expected a boolean")
    row["price_tolerance"] = optional(parse_tolerance, row["price_tolerance"], f"{path}.price_tolerance")
    return row


def parse_receipt(value, path):
    row = record(
        value, path,
        "receipt_line_id po_number po_line_id uom kind eligible_qty prior_allocated_qty prior_use_ref source_ref",
    )
    validate_fields(row, path, string, "receipt_line_id", "po_number", "po_line_id", "uom")
    row["kind"] = choice(row["kind"], f"{path}.kind", ("goods", "service"))
    validate_fields(row, path, decimal_text, "eligible_qty")
    validate_fields(row, path, source_ref, "source_ref")
    prior_quantity(row, path, "prior_allocated_qty")
    return row


def parse_allocation(value, path):
    row = record(value, path, "receipt_line_id qty source_ref")
    validate_fields(row, path, string, "receipt_line_id")
    validate_fields(row, path, decimal_text, "qty")
    validate_fields(row, path, source_ref, "source_ref")
    require(row["qty"] > ZERO, f"{path}.qty", "expected a positive allocation")
    return row


def po_key(row):
    return row["po_number"], row["po_line_id"]


def rows_by_key(values, path, parse, key):
    result = {}
    for index, raw in enumerate(array(values, path)):
        item_path = f"{path}[{index}]"
        row = parse(raw, item_path)
        identity = key(row)
        require(identity not in result, item_path, "duplicate structural key")
        result[identity] = row
    return result


def parse_line(value, path):
    require(isinstance(value, dict), path, "expected an invoice line object")
    kind = choice(value.get("kind"), f"{path}.kind", ("goods", "service", "manual"))
    if kind == "manual":
        row = record(value, path, "line_id kind source_ref reason")
        validate_fields(row, path, source_ref, "reason", "source_ref")
        validate_fields(row, path, string, "line_id")
        return row

    row = record(
        value, path,
        "line_id kind po_number po_line_id uom qty net_unit_price net_line_amount source_ref receipt_allocations",
    )
    validate_fields(row, path, string, "line_id", "uom")
    for name in ("po_number", "po_line_id"):
        row[name] = optional(string, row[name], f"{path}.{name}")
    require(
        (row["po_number"] is None) == (row["po_line_id"] is None),
        path, "provide both PO keys, or null for both",
    )
    validate_fields(row, path, decimal_text, "qty", "net_unit_price", "net_line_amount")
    require(row["qty"] > ZERO, f"{path}.qty", "expected a positive invoice quantity")
    validate_fields(row, path, source_ref, "source_ref")
    row["receipt_allocations"] = list(rows_by_key(
        row["receipt_allocations"], f"{path}.receipt_allocations",
        parse_allocation, lambda allocation: allocation["receipt_line_id"],
    ).values())
    return row


def parse_header(value, path, current=False):
    fields = "invoice_id vendor_id invoice_number source_ref"
    row = record(value, path, f"{fields} lines" if current else fields)
    validate_fields(row, path, string, "invoice_id", "vendor_id")
    validate_fields(row, path, source_ref, "source_ref")
    row["invoice_number"] = optional(string, row["invoice_number"], f"{path}.invoice_number")
    if current:
        row["lines"] = rows_by_key(row["lines"], f"{path}.lines", parse_line, lambda line: line["line_id"])
        require(row["lines"], path, "a current invoice needs at least one line")
    return row


def read_batch(value):
    batch = record(value, "$", "scope po_lines receipt_lines invoices other_invoice_headers")
    scope = parse_scope(batch["scope"], "$.scope")
    orders = rows_by_key(batch["po_lines"], "$.po_lines", parse_po, po_key)
    receipts = rows_by_key(
        batch["receipt_lines"], "$.receipt_lines", parse_receipt, lambda row: row["receipt_line_id"],
    )
    invoice_id = lambda row: row["invoice_id"]
    invoices = rows_by_key(
        batch["invoices"], "$.invoices",
        lambda value, path: parse_header(value, path, current=True), invoice_id,
    )
    other_invoices = rows_by_key(batch["other_invoice_headers"], "$.other_invoice_headers", parse_header, invoice_id)
    require(invoices.keys().isdisjoint(other_invoices), "$.other_invoice_headers", "invoice IDs overlap current records")
    return scope, orders, receipts, invoices, other_invoices


def duplicate_review(scope, current, others):
    groups = defaultdict(list)
    flags = {invoice_id: [] for invoice_id in current}
    incomplete_vendors = set()
    for population, in_batch in ((current, True), (others, False)):
        for invoice_id, invoice in population.items():
            if invoice["invoice_number"] is not None:
                identity = invoice["vendor_id"], invoice["invoice_number"]
                groups[identity].append({
                    "invoice_id": invoice_id,
                    "source_ref": invoice["source_ref"],
                    "in_current_batch": in_batch,
                })
            else:
                incomplete_vendors.add(invoice["vendor_id"])
                if in_batch:
                    flags[invoice_id].append("invoice_number_unconfirmed")
    candidates = []
    for (vendor, number), records in groups.items():
        affected = [row["invoice_id"] for row in records if row["in_current_batch"]]
        if len(records) > 1 and affected:
            candidates.append({"vendor_id": vendor, "invoice_number": number, "records": records})
            for invoice_id in affected:
                flags[invoice_id].append("duplicate_invoice_candidate")
    for invoice_id, invoice in current.items():
        if scope["duplicate_history_ref"] is None or invoice["vendor_id"] in incomplete_vendors:
            flags[invoice_id].append("duplicate_history_unconfirmed")
    return candidates, flags


def price_review(line, order, flags):
    price_delta = line["net_unit_price"] - order["net_unit_price"]
    expected_amount = line["qty"] * order["net_unit_price"]
    policy = order["price_tolerance"]
    if price_delta:
        if policy is None:
            flags.append("price_tolerance_unconfirmed")
        else:
            abs_limit = policy["max_abs_unit"]
            percent_limit = policy["max_percent"]
            change = abs(price_delta)
            exceeds_abs = abs_limit is not None and change > abs_limit
            exceeds_percent = (
                percent_limit is not None and order["net_unit_price"] > ZERO
                and change * HUNDRED > percent_limit * order["net_unit_price"]
            )
            if exceeds_abs or exceeds_percent:
                flags.append("price_outside_tolerance")
            if percent_limit is not None and order["net_unit_price"] == ZERO:
                flags.append("price_percent_undefined")
    return {
        "po_net_unit_price": order["net_unit_price"],
        "signed_unit_price_difference": price_delta,
        "expected_at_po_price": expected_amount,
        "signed_net_amount_difference": line["net_line_amount"] - expected_amount,
        "tolerance": policy,
    }


def inspect_line(line, invoice, scope, orders, receipts, order_claims, receipt_claims):
    result = {
        "invoice_id": invoice["invoice_id"], "line_id": line["line_id"], "source_ref": line["source_ref"],
        "kind": line["kind"], "flags": [],
    }
    flags = result["flags"]
    if line["kind"] == "manual":
        result.update(reason=line["reason"])
        flags.append("manual_line_review")
        return result

    result.update({name: line[name] for name in (
        "po_number", "po_line_id", "uom", "qty", "net_unit_price", "net_line_amount",
    )})
    result["receipt_allocations"] = [
        {**allocation, "status": "po_context_unconfirmed"} for allocation in line["receipt_allocations"]
    ]
    if line["net_line_amount"] != line["qty"] * line["net_unit_price"]:
        flags.append("invoice_extension_unreconciled")
    key = po_key(line)
    if key == (None, None):
        flags.append("po_line_unconfirmed")
        return result
    order = orders.get(key)
    if order is None:
        flags.append("po_line_not_in_sources")
        return result
    fields_to_match = (
        ("po_vendor_differs", invoice["vendor_id"], order["vendor_id"]),
        ("po_currency_differs", scope["currency"], order["currency"]),
        ("po_unit_differs", line["uom"], order["uom"]),
        ("po_kind_differs", line["kind"], order["kind"]),
    )
    mismatches = [flag for flag, invoice_value, po_value in fields_to_match if invoice_value != po_value]
    if mismatches:
        flags.extend(mismatches)
        return result

    order_claims[key].append((result, line["qty"]))
    result["price"] = price_review(line, order, flags)
    linked_qty = ZERO
    if not line["receipt_allocations"]:
        flags.append("receipt_allocation_missing")
    for allocation in result["receipt_allocations"]:
        receipt_id = allocation["receipt_line_id"]
        receipt = receipts.get(receipt_id)
        if receipt is None:
            allocation["status"] = "not_in_sources"
            flags.append("receipt_not_in_sources")
        elif po_key(receipt) != key or receipt["uom"] != line["uom"] or receipt["kind"] != line["kind"]:
            allocation["status"] = "po_unit_or_kind_differs"
            allocation["receipt_source_ref"] = receipt["source_ref"]
            flags.append("receipt_po_unit_or_kind_differs")
        else:
            allocation["status"] = "linked"
            allocation["receipt_source_ref"] = receipt["source_ref"]
            linked_qty += allocation["qty"]
            receipt_claims[receipt_id].append((result, allocation["qty"]))
    result["linked_receipt_qty"] = linked_qty
    result["signed_qty_less_linked_receipt"] = line["qty"] - linked_qty
    if linked_qty != line["qty"]:
        flags.append("receipt_qty_differs")
    return result


def claim_detail(line, qty):
    return {"invoice_id": line["invoice_id"], "line_id": line["line_id"], "qty": qty}


def capacity_review(sources, claims, capacity_field, use_field, prefix, unverified_by_key):
    results = []
    for key, entries in claims.items():
        result = sources[key].copy()
        result["batch_claim_qty"] = sum((qty for _, qty in entries), ZERO)
        result["claims"] = [claim_detail(line, qty) for line, qty in entries]
        prior_use = result[use_field]
        flags = []
        unverified = unverified_by_key.get(key)
        if unverified:
            result["unverified_claims"] = unverified
            flags.append(f"{prefix}_other_claim_unverified")
        if prefix == "po" and not result["batch_complete"]:
            flags.append("po_batch_incomplete")
        if prior_use is None:
            remaining = None
            overage = None
            flags.append(f"{prefix}_prior_use_unconfirmed")
        else:
            remaining = result[capacity_field] - prior_use
            overage = max(ZERO, result["batch_claim_qty"] - remaining)
            if remaining < ZERO:
                flags.append(f"{prefix}_prior_use_exceeds_capacity")
            if overage:
                flags.append(f"{prefix}_capacity_exceeded")
        result.update(remaining_before_batch=remaining, batch_claim_overage=overage, flags=flags)
        results.append(result)
        for line, _ in entries:
            line["flags"].extend(flags)
    return results


def review(scope, orders, receipts, invoices, others):
    candidates, invoice_flags = duplicate_review(scope, invoices, others)
    order_claims = defaultdict(list)
    receipt_claims = defaultdict(list)
    reviewed = []
    for invoice_id, invoice in invoices.items():
        lines = [
            inspect_line(line, invoice, scope, orders, receipts, order_claims, receipt_claims)
            for line in invoice["lines"].values()
        ]
        result = {name: invoice[name] for name in ("invoice_id", "vendor_id", "invoice_number", "source_ref")}
        reviewed.append({**result, "flags": invoice_flags[invoice_id], "lines": lines})
    unverified_orders = defaultdict(list)
    unverified_receipts = defaultdict(list)
    for invoice in reviewed:
        for line in invoice["lines"]:
            if line["kind"] == "manual":
                continue
            if "price" not in line:
                unverified_orders[po_key(line)].append(claim_detail(line, line["qty"]))
            for allocation in line["receipt_allocations"]:
                if allocation["status"] != "linked":
                    unverified_receipts[allocation["receipt_line_id"]].append(claim_detail(line, allocation["qty"]))
    order_review = capacity_review(orders, order_claims, "ordered_qty", "prior_invoiced_qty", "po", unverified_orders)
    receipt_review = capacity_review(
        receipts, receipt_claims, "eligible_qty", "prior_allocated_qty", "receipt", unverified_receipts,
    )

    line_count = flagged_lines = flagged_invoices = 0
    for invoice in reviewed:
        for line in invoice["lines"]:
            line["flags"] = list(dict.fromkeys(line["flags"]))
            line_count += 1
            flagged_lines += bool(line["flags"])
        invoice["requires_review"] = bool(invoice["flags"]) or any(line["flags"] for line in invoice["lines"])
        flagged_invoices += invoice["requires_review"]
    return {
        "scope": scope,
        "summary": {
            "invoice_count": len(reviewed), "invoice_line_count": line_count,
            "invoice_count_with_flags": flagged_invoices, "line_count_with_line_flags": flagged_lines,
            "duplicate_candidate_groups": len(candidates),
        },
        "duplicate_candidates": candidates,
        "po_capacity": order_review,
        "receipt_capacity": receipt_review,
        "invoices": reviewed,
    }


def unique_fields(pairs):
    row = dict(pairs)
    require(len(row) == len(pairs), "JSON", "duplicate field name")
    return row


def decimal_output(value):
    if isinstance(value, Decimal):
        return format(value, "f")
    raise TypeError("unexpected report value")


def main():
    try:
        require(len(sys.argv) == 1, "usage", "supply the input JSON on standard input with no arguments")
        raw = sys.stdin.buffer.read(MAX_INPUT_BYTES + 1)
        require(0 < len(raw) <= MAX_INPUT_BYTES, "input", "expected one UTF-8 JSON object up to 16 MiB")
        try:
            batch = json.loads(raw.decode("utf-8-sig"), object_pairs_hook=unique_fields)
        except (UnicodeDecodeError, json.JSONDecodeError, RecursionError, ValueError) as error:
            if isinstance(error, InvalidInput):
                raise
            raise InvalidInput("input: invalid UTF-8 JSON") from None
        with localcontext() as context:
            context.prec = 64
            report = review(*read_batch(batch))
        output = json.dumps(report, indent=2, ensure_ascii=True, default=decimal_output)
    except InvalidInput as error:
        print(error, file=sys.stderr)
        return 2
    print(output)
    return 0


if __name__ == "__main__":
    sys.exit(main())

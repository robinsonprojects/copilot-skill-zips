"""Calculate review deltas from normalized, evidenced USD comparisons on stdin."""

import json
import re
import sys
from collections import Counter
from datetime import date


KEY_FIELDS = ('entity', 'payer', 'product', 'claim', 'line')
SUBTRACTIONS = ('patient_liability', 'cob_reduction', 'other_reduction')
MONEY = re.compile(r'-?[0-9]{1,12}\.[0-9]{2}')
NEXT_STEPS = {
    'duplicate_unit': 'Resolve duplicate or overlapping snapshots before comparing this unit.',
    'adjudication_unresolved': 'Verify the active adjudication and linked prior events as of the cutoff.',
    'denial_review': 'Route the denial evidence to revenue cycle and verify the permitted correction or dispute path.',
    'zero_pay_review': 'Trace the zero payment to benefits, COB, bundling, denial or a missing adjudication.',
    'evidence_unresolved': 'Obtain the missing payment, component or applicable pricing evidence and reperform.',
    'payer_shortfall_review': 'Reperform pricing and benefit calculations and verify the payer review route and clock.',
    'potential_overpayment': 'Send to the designated overpayment reviewer with the applicable adjudication and pricing evidence.',
    'component_review': 'Trace differences in allowed or patient liability amounts independently of payer payment.',
    'within_threshold': 'Retain the raw variance for monitoring and review repeated patterns if relevant.',
    'matched_payer_payment': 'Retain as a payer-payment comparison for the supported measures shown.',
    'matched_zero': 'Retain the source explaining the supported zero payer obligation.',
}


class InputError(ValueError):
    """An input value failed a schema check."""


def require(condition, path, message):
    if not condition:
        raise InputError(f'{path}: {message}')


def check_object(value, fields, path):
    require(isinstance(value, dict), path, 'expected an object')
    missing = sorted(set(fields) - value.keys())
    require(not missing, path, f'missing required fields {", ".join(missing)}')
    require(len(value) == len(fields), path, 'unrecognized field present')


def check_string(value, path, nullable=False):
    if value is None and nullable:
        return
    require(isinstance(value, str) and bool(value.strip()) and value == value.strip(),
            path, 'expected nonblank text without outer whitespace')


def check_choice(value, choices, path):
    require(value in choices, path, 'expected one of the documented choices')


def check_date(value, path, nullable=False):
    if value is None and nullable:
        return
    try:
        parsed = date.fromisoformat(value)
    except (ValueError, TypeError):
        raise InputError(f'{path}: expected a valid YYYY-MM-DD date') from None
    require(parsed.isoformat() == value, path, 'expected YYYY-MM-DD')


def cents(value, path, nullable=False, signed=False):
    if value is None and nullable:
        return None
    require(isinstance(value, str) and MONEY.fullmatch(value), path,
            'expected a USD string with two decimal places')
    require(signed or not value.startswith('-'), path, 'expected a nonnegative USD amount')
    return int(value.replace('.', ''))


def dollars(amount):
    if amount is None:
        return None
    whole, fraction = divmod(abs(amount), 100)
    sign = '-' if amount < 0 else ''
    return f'{sign}{whole}.{fraction:02d}'


def delta(expected, actual):
    return expected - actual if expected is not None and actual is not None else None


def validate_row(row, grain, path):
    check_object(row, (*KEY_FIELDS, 'pricing_date', 'claim_source', 'actual', 'expected'), path)
    for key in KEY_FIELDS[:-1]:
        check_string(row[key], f'{path}.{key}')
    if grain == 'claim':
        require(row['line'] is None, f'{path}.line', 'must be null for claim grain')
    else:
        check_string(row['line'], f'{path}.line')
    check_date(row['pricing_date'], f'{path}.pricing_date', nullable=True)
    check_string(row['claim_source'], f'{path}.claim_source')

    actual = row['actual']
    actual_path = f'{path}.actual'
    check_object(actual, ('state', 'version', 'date', 'source', 'history', 'history_source',
                          'prior_versions', 'components', 'allowed', 'allowed_basis', 'paid',
                          *SUBTRACTIONS, 'adjustment_refs'), actual_path)
    check_choice(actual['state'], ('paid', 'zero_pay', 'denied', 'reversed', 'pending', 'unresolved'),
                 f'{actual_path}.state')
    for name in ('history', 'components'):
        check_choice(actual[name], ('verified', 'unresolved'), f'{actual_path}.{name}')
    for name in ('version', 'source', 'history_source'):
        check_string(actual[name], f'{actual_path}.{name}', nullable=True)
    check_date(actual['date'], f'{actual_path}.date', nullable=True)
    check_choice(actual['allowed_basis'], ('reported', 'supported_reconstruction', None),
                 f'{actual_path}.allowed_basis')
    for name in ('prior_versions', 'adjustment_refs'):
        require(isinstance(actual[name], list), f'{actual_path}.{name}', 'expected an array')
        for index, ref in enumerate(actual[name]):
            check_string(ref, f'{actual_path}.{name}[{index}]')
    actual_amounts = {
        name: cents(actual[name], f'{actual_path}.{name}', nullable=True)
        for name in ('allowed', 'paid', *SUBTRACTIONS)
    }

    expected = row['expected']
    expected_path = f'{path}.expected'
    check_object(expected, ('status', 'version', 'effective_from', 'effective_through', 'rate_source',
                            'calculation_source', 'allowed', *SUBTRACTIONS), expected_path)
    check_choice(expected['status'], ('verified', 'unresolved'), f'{expected_path}.status')
    for name in ('version', 'rate_source', 'calculation_source'):
        check_string(expected[name], f'{expected_path}.{name}', nullable=True)
    for name in ('effective_from', 'effective_through'):
        check_date(expected[name], f'{expected_path}.{name}', nullable=True)
    expected_amounts = {
        name: cents(expected[name], f'{expected_path}.{name}', nullable=True)
        for name in ('allowed', *SUBTRACTIONS)
    }
    return actual_amounts, expected_amounts


def pricing_issue(row, expected_amounts):
    expected = row['expected']
    if expected['status'] != 'verified':
        return 'The expected pricing or payer obligation has unresolved evidence.'
    if not all(expected[key] for key in ('version', 'rate_source', 'calculation_source')):
        return 'The applicable version, rate or calculation locator is missing.'
    pricing_date = row['pricing_date']
    effective_from, effective_through = expected['effective_from'], expected['effective_through']
    if not pricing_date or not effective_from or pricing_date < effective_from or (
        effective_through and pricing_date > effective_through
    ):
        return 'The pricing date is unsupported or falls outside the stated effective period.'
    if any(amount is None for amount in expected_amounts.values()):
        return 'At least one expected payment component is unknown.'
    if expected_amounts['allowed'] < sum(expected_amounts[key] for key in SUBTRACTIONS):
        return 'Expected subtractions exceed the expected allowed amount.'
    return None


def adjudication_issue(actual, as_of):
    if actual['history'] != 'verified' or not all(
        actual[key] for key in ('date', 'version', 'source', 'history_source')
    ):
        return 'The active adjudication or its history is unsupported.'
    if actual['date'] > as_of:
        return 'The referenced adjudication occurs after the cutoff.'
    if actual['state'] in ('reversed', 'pending', 'unresolved'):
        return 'The claim history does not show a supported active final adjudication.'
    return None


def actual_components_issue(actual, amounts, consistent_paid):
    if not consistent_paid or actual['components'] != 'verified' or any(
        amounts[key] is None for key in SUBTRACTIONS
    ):
        return 'The payment or adjudication components are unresolved or inconsistent.'
    allowed = amounts['allowed']
    if allowed is not None and actual['allowed_basis'] is None:
        return 'The stated actual allowed amount has no supported basis.'
    if allowed is not None and allowed != amounts['paid'] + sum(amounts[key] for key in SUBTRACTIONS):
        return 'The actual allowed amount does not tie to the same-basis payment and deductions.'
    return None


def compare(row, actual_amounts, expected_amounts, as_of, threshold, duplicate):
    actual = row['actual']
    expected_problem = pricing_issue(row, expected_amounts)
    expected_paid = None if expected_problem else expected_amounts['allowed'] - sum(
        expected_amounts[key] for key in SUBTRACTIONS
    )

    state = actual['state']
    actual_problem = adjudication_issue(actual, as_of)
    supported_paid = actual_amounts['paid']
    supported_allowed = actual_amounts['allowed'] if actual['allowed_basis'] else None
    supported_patient = actual_amounts['patient_liability']
    consistent_paid = supported_paid is not None and (
        (state == 'paid' and supported_paid > 0) or (state == 'zero_pay' and supported_paid == 0)
    )
    comparable = not (duplicate or expected_problem or actual_problem) and consistent_paid
    differences = {
        'allowed_delta': delta(expected_amounts['allowed'], supported_allowed) if comparable else None,
        'payer_paid_delta': delta(expected_paid, supported_paid) if comparable else None,
        'patient_liability_delta': delta(expected_amounts['patient_liability'], supported_patient)
        if comparable else None,
    }
    components_problem = actual_components_issue(actual, actual_amounts, consistent_paid) if state in (
        'paid', 'zero_pay'
    ) else None
    issues = [issue for issue in (actual_problem, expected_problem) if issue]
    if duplicate:
        status = 'duplicate_unit'
        issues.append('Multiple rows share the same logical comparison key.')
    elif actual_problem:
        status = 'adjudication_unresolved'
    elif state == 'denied':
        status = 'denial_review'
    elif state == 'zero_pay' and (expected_paid != 0 or components_problem):
        status = 'zero_pay_review'
        if components_problem:
            issues.append(components_problem)
    elif expected_problem or components_problem:
        status = 'evidence_unresolved'
        if components_problem:
            issues.append(components_problem)
    elif differences['payer_paid_delta'] > threshold:
        status = 'payer_shortfall_review'
    elif differences['payer_paid_delta'] < -threshold:
        status = 'potential_overpayment'
    elif any(abs(value) > threshold for value in differences.values() if value is not None):
        status = 'component_review'
    elif any(differences.values()):
        status = 'within_threshold'
    elif state == 'zero_pay':
        status = 'matched_zero'
    else:
        status = 'matched_payer_payment'

    report = {
        **row,
        'status': status,
        'issues': issues,
        'next_step': NEXT_STEPS[status],
        'expected_payer_paid': dollars(expected_paid),
        **{name: dollars(value) for name, value in differences.items()},
    }
    candidate = differences['payer_paid_delta'] if status == 'payer_shortfall_review' else 0
    return report, candidate


def unit_key(row):
    return tuple(row[name] for name in KEY_FIELDS)


def review(batch):
    check_object(batch, ('scope', 'as_of', 'grain', 'threshold', 'records', 'provider_adjustments'), 'input')
    as_of, grain = batch['as_of'], batch['grain']
    check_string(batch['scope'], 'scope')
    check_date(as_of, 'as_of')
    check_choice(grain, ('claim', 'line'), 'grain')
    threshold = cents(batch['threshold'], 'threshold')
    records, offsets = batch['records'], batch['provider_adjustments']
    require(isinstance(records, list), 'records', 'expected an array')
    require(isinstance(offsets, list), 'provider_adjustments', 'expected an array')

    amounts = [validate_row(row, grain, f'records[{index}]') for index, row in enumerate(records)]
    unit_counts = Counter(unit_key(row) for row in records)
    rows = []
    candidate_subtotal = 0
    for index, (row, (actual, expected)) in enumerate(zip(records, amounts)):
        result, candidate = compare(row, actual, expected, as_of, threshold, unit_counts[unit_key(row)] > 1)
        rows.append({'input_row': index + 1, **result})
        candidate_subtotal += candidate

    provider_adjustments = []
    for index, offset in enumerate(offsets):
        path = f'provider_adjustments[{index}]'
        check_object(offset, ('date', 'amount', 'code', 'source'), path)
        check_date(offset['date'], f'{path}.date')
        check_string(offset['code'], f'{path}.code')
        check_string(offset['source'], f'{path}.source')
        amount = cents(offset['amount'], f'{path}.amount', signed=True)
        provider_adjustments.append({**offset, 'amount': dollars(amount), 'after_as_of': offset['date'] > as_of})

    counts = Counter(row['status'] for row in rows)
    return {
        'scope': batch['scope'],
        'as_of': as_of,
        'grain': grain,
        'currency': 'USD',
        'threshold': dollars(threshold),
        'summary': {
            'input_rows': len(records),
            'unique_units': len(unit_counts),
            'duplicate_units': sum(count > 1 for count in unit_counts.values()),
            'rows_by_status': dict(sorted(counts.items())),
            'review_candidate_rows': counts['payer_shortfall_review'],
            'review_candidate_subtotal': dollars(candidate_subtotal),
            'provider_adjustment_rows': len(provider_adjustments),
        },
        'rows': rows,
        'provider_adjustments': provider_adjustments,
    }


def unique_json_fields(pairs):
    obj = dict(pairs)
    require(len(obj) == len(pairs), 'input', 'duplicate JSON field')
    return obj


def main():
    try:
        require(len(sys.argv) == 1, 'input', 'pass one normalized JSON batch on standard input')
        content = sys.stdin.buffer.read().decode('utf-8-sig')
        batch = json.loads(content, object_pairs_hook=unique_json_fields)
        report = json.dumps(review(batch), indent=2, ensure_ascii=True, allow_nan=False)
    except InputError as exc:
        print(f'Input error: {exc}', file=sys.stderr)
        return 2
    except (ValueError, RecursionError):
        print('Input error: expected valid normalized JSON.', file=sys.stderr)
        return 2
    print(report)
    return 0


if __name__ == '__main__':
    raise SystemExit(main())

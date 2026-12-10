# Normalize and review a batch

## Prepare one supported comparison per unit

1. Keep a source register with extract times, reporting and service dates, inclusion filters, source record counts, and independent control totals when available. Confirm the provider, plan, currency and result grain. An empty batch means no units were evaluated. Establish whether the source truly has no in-scope units or the population is unavailable.
2. Use the active claim or service-line snapshot at the inclusive adjudication cutoff. Link payer and provider IDs through adjustments, reversals, replacements and prior payments. Verify an active adjudication even when it has no predecessor. If an offset, overlapping allocation, split line or incremental payment cannot be reconciled, hold the comparison and retain the source trail. Keep comparison scopes disjoint across batches. Count a unit once and use one grain for subtotal and escalation. For claim-level pricing with no allocation, compare at claim grain. For lines, use traceable same-basis amounts and reconcile to the claim where possible.
3. Use the actual payer component in the active determination. Record actual allowed only as a reported amount on the same basis as the expected allowed, or when an approved reconstruction independently supports it. Record an explicit locator and derivation for a reconstruction. Billed charges, contractual write-offs, patient collections, prior payments, and cash offsets are distinct measures. Avoid inferring an allowed amount solely from paid plus patient liability or from CO codes.
4. Verify each normalized component independently. Expected payer payable = expected allowed − expected patient liability − applicable COB reduction − other post-allowance reduction. Include eligible units, contractual limits and pre-allowance reductions in expected allowed and apply each reduction once. For COB, use the impact on this payer's obligation under the applicable method. For other reductions, include only supported deductions to this payer's payment after allowed and retain separate authority. When available on this basis, actual allowed must equal actual paid plus normalized adjudicated liability, applicable COB reduction, and other post-allowance reductions. Rates, supplements, interest, adjustments, or payment methods outside this basis require a separately evidenced specialist workpaper. Unknown and zero have different meanings.

## Calculator input

Read [the fictional JSON](../examples/fictional-batch.json) for a complete example. Use exact documented fields, including keys whose value is `null`. Use UTF-8 JSON (with or without BOM, LF or CRLF), IDs as strings, ISO dates `YYYY-MM-DD` and USD strings such as `"123.45"`. Amounts must have two decimal places and one to twelve integer digits. No commas or exponents. Money fields are nonnegative except the signed provider adjustment amount. Leave unknown optional fields as `null`. Keep notes as short source locators and record only what the audience needs. No raw 835 or whole contract is parsed by the calculator.

**Batch**

| Field | Meaning |
| --- | --- |
| `scope` | Short description of the population and relevant exclusions. |
| `as_of` | Inclusive adjudication cutoff. Separate from `pricing_date`. |
| `grain` | `claim` or `line` for the whole batch. |
| `threshold` | Approved positive delta screening threshold or `"0.00"` when absent. Exactly equal is within threshold. |
| `records` | Array of comparisons. Empty is valid and evaluates zero units. |
| `provider_adjustments` | Array of separate provider-level activity with `date`, signed `amount`, `code`, and `source`. A negative amount is a cash reduction in this normalized convention. Verify and document the original sign and conversion. Use `[]` when none are included and document coverage. These values never change a claim comparison. |

**Record**

| Field | Meaning |
| --- | --- |
| `entity`, `payer`, `product`, `claim`, `line` | Stable logical key for this adjudication scope. All are nonempty case-sensitive strings except `line` must be `null` for claim grain. Apply the source-backed identifier conventions before input and retain the link to original IDs. Every row sharing the same key is quarantined. |
| `pricing_date` | Contract or program pricing date based on its required service, discharge or other event. `null` means unresolved. |
| `claim_source` | Authorized claim record or workpaper locator with entity, line, price-driving facts, dates and approved identifier crosswalk as applicable. |
| `actual`, `expected` | Objects as described below. |

**Actual**

| Field | Meaning |
| --- | --- |
| `state` | `paid`, `zero_pay`, `denied`, `reversed`, `pending`, or `unresolved`. `paid` needs positive payer dollars. `zero_pay` needs explicit `"0.00"`. Use `denied` for a denial even when cash is zero and avoid comparing paid lines against a partly denied claim aggregate. |
| `version`, `date`, `source` | Selected adjudication identifier, dated event and evidence locator. `null` permitted for gaps. `source` locates the reported figures or documented re-creation and their grain. |
| `history`, `history_source`, `prior_versions` | `verified` or `unresolved`; locator for claim history through cutoff or `null`; array of earlier version identifiers and locators (empty when none). When a reverse or pending event is the last supported state, record that state and avoid supplying old dollars as current. |
| `components` | `verified` when the same-basis amounts and adjustment allocations are supported, `unresolved` otherwise. Keep raw deltas eligible for re-performance where there is enough numeric evidence, but exclude unresolved rows from the review subtotal. |
| `allowed`, `allowed_basis`, `paid`, `patient_liability`, `cob_reduction`, `other_reduction` | Same-basis adjudicated figures. `allowed_basis` is `reported`, `supported_reconstruction`, or `null`. When allowed is unknown, leave both fields `null`. The remaining money fields can be `null` for evidence gaps. Set a reduction to zero only if the evidence supports no applicable deduction. |
| `adjustment_refs` | Array of material adjustment codes and locators. Include relevant group code, CARC/RARC, amount and source or a pointer to the exact workpaper. Empty when no adjustment evidence is included. |

**Expected**

| Field | Meaning |
| --- | --- |
| `status` | `verified` when source authority, applicable interval, rate and all payment components are supportable for this unit; `unresolved` otherwise. |
| `version`, `rate_source`, `calculation_source` | Applicable version, exact authority locator, and calculation workpaper locating the calculation inputs, benefit, COB and reductions. Any missing value can be `null` and blocks the expected payer amount. |
| `effective_from`, `effective_through` | Inclusive effective window of the applicable version. `effective_through: null` with `status: verified` means the source supports an open-ended window. For unknown bounds, set `status` to `unresolved`. |
| `allowed`, `patient_liability`, `cob_reduction`, `other_reduction` | Independently supported same-basis amounts. `null` is unknown and blocks the payable amount. Do not adopt the payer's disputed liability or deductions as expected values without checking the authoritative basis. |

Use the available approved Python runner for `scripts/review.py`. For a local fictional trial from the extracted directory, run `python3 scripts/review.py < examples/fictional-batch.json`. The helper opens no work files, requires standard input only, and emits one JSON object on stdout. Structural errors return exit code 2 and a field location or generic reason on stderr with no result object. Correct normalization and re-run. Keep questions about source accuracy or missing evidence as worklist items.

## Reperform and route the results

- Log the number of input rows, unique units, duplicate units and counts by status. A batch with no supported comparison yields no evaluated payment agreement even if its candidate subtotal is zero. A matching payer component with unavailable actual allowed establishes agreement on the supported payer component only.
- `payer_shortfall_review` contributes the raw positive payer-paid variance to the candidate subtotal when the variance exceeds the threshold and the paid adjudication and expected obligation are supported. This subtotal excludes other review queues. Keep negative payer differences labeled `potential_overpayment` when beyond threshold; use the designated overpayment review channel. `component_review` catches allowed or liability variances beyond threshold when payer-paid difference is within it.
- Keep `zero_pay_review` and `denial_review` for follow-up, even when some amounts are observable. A supported zero obligation can be `matched_zero`. Keep `adjudication_unresolved`, `evidence_unresolved` and `duplicate_unit` pending. Raw deltas on zero-pay or unresolved component rows are arithmetic only and excluded from the subtotal. `within_threshold` retains its raw signed values. `matched_payer_payment` concerns the supported amounts shown.
- For each open row, link the claim, selected adjudication, history and adjustment, contract/rate and benefit calculation. Record the suspected issue, evidence needed, named role or owner, verified authority and trigger for any deadline, and proposed action. Prioritize a substantiated close deadline and then repeat patterns or dollar size. Route denial/zero pay to revenue cycle, contract or rate gaps to payer contracting, questionable offsets to payment reconciliation, and unresolved authority to the designated compliance or legal reviewer.
- In the Excel workpaper, include the normalized scope and row/count/subtotal controls, open and monitored rows, supporting history and offsets, and a source register. Use filters and literal identifiers, numeric USD amounts, and unverified dates left blank with status. Keep independent allowed, payer and patient amounts visible. Avoid counting both the allowed and payer-paid deltas toward the same dollars. Keep unknowns blank, preserve row evidence, and verify resulting totals and key rows before presenting the workpaper.

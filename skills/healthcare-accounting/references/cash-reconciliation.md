# Payer cash reconciliation

Compare three independent sources at the entity and settlement level, using USD and exact cents. This workpaper tests cash amounts and cutoff evidence. Use the patient accounting playbook for revenue recognition and A/R.

## Prepare the input population

1. Capture files, extraction times, operating unit, cash or clearing account scope, date bases and close cutoff. If investigating cutoff, include an agreed subsequent-day window on all applicable exports. Record independent control counts and totals from the source systems before normalization. Ask for them when missing and label population completeness unverified.
2. Create a confirmed crosswalk for the settlement ID from remit, bank and GL evidence. Include payer or trace context in the crosswalk when IDs are reused. Preserve leading zeros. A shared batch can have multiple rows in a source if the crosswalk supports the split. Unresolved or ambiguous keys belong in the exception queue. Quantify excluded rows and dollars from all three sources. Do not match on amounts alone or force a many-to-many match.
3. Use authorized source records in the approved tenant, including claim-level detail as needed to verify the settlement mapping and exceptions. For this calculation, prepare one normalized batch-level CSV per source with the exact headers below. Use stable entity, settlement and source-row references in the required format. Keep the original records, mappings and control totals in the approved workspace. A source file with extra fields can still be used to prepare a normalized copy in the tenant. For raw 835 data, use an approved parser or a validated remittance export to establish the normalized amounts and keys. The helper reads only the documented batch-level CSV format. Save it as UTF-8 (BOM accepted). Use the date appropriate to each leg, respectively remit effective date, bank posted date, and GL posting date, all as YYYY-MM-DD.

| Source | Exact header order | Normalization |
|---|---|---|
| Remit | `entity,currency,settlement_id,row_ref,date,claim_paid,provider_adjustment` | Aggregate signed claim-paid amounts. Record signed cash effect of each provider-level adjustment (PLB) once. If only a PLB is in a row, use 0.00 for claim_paid. Preserve the raw PLB convention in a mapping note. For example, a 20.00 recoupment that reduces net cash is -20.00 in provider_adjustment. A net EFT amount must not be used as claim_paid before PLBs. |
| Bank | `entity,currency,settlement_id,row_ref,date,cash` | Use actual bank cash for the scoped receipt or reversal. Positive inflow and negative outflow. Document any mapping of several settlements to one bank deposit. Use only independently supported splits. |
| GL | `entity,currency,settlement_id,row_ref,date,cash` | Use the designated cash or clearing side of the recorded entry, excluding offsets and balancing lines. Map it to the same positive inflow and negative outflow convention. Document the account and mapping. |

Each row must be USD, with a plain decimal amount (up to 12 whole digits and two decimal places). Blank amounts, accounting-style commas and parentheses, scientific notation, and precision beyond cents need correction upstream. Confirm each alias contains only ASCII letters, digits, dots, underscores or hyphens, starts with a letter or digit, and has at most 64 characters. Row references must be unique within each entity and source. Use zero only when confirmed. A header-only file means no supplied rows for that source. All three header-only files fail validation. Inspect the source records before normalizing any values that resemble dates, formula text or scientific notation.

## Run and interpret

Locate the bundled `scripts/reconcile_cash.py` through the skill tools. Use the confirmed normalized paths and close cutoff. The helper reads three distinct local files and returns one JSON report on standard output.

```sh
python3 scripts/reconcile_cash.py --remit remit.csv --bank bank.csv --gl gl.csv --cutoff 2026-10-31
```

- For each entity and settlement, expected cash = claim payments + signed provider adjustments. The report has three pairwise differences (Bank − Expected, GL − Bank, GL − Expected) and signed input totals. A missing source is JSON null with a flag. A present zero has rows and a total of 0.00. A missing comparison stays null.
- Row counts, sums, dates and source references are included per settlement. Input totals reflect supplied normalized rows only. Exact cents reveal differences in either direction regardless of net offset. Supplement the machine results with raw-source totals, exclusions and reviewer evidence.
- The cutoff is inclusive. A settlement with observed dates on both sides has a `crosses_cutoff` flag. A settlement with only observed dates after cutoff has an `all_observed_dates_after_cutoff` flag. No row is filtered out. Verify which entries actually belong in the reporting period. Even when all three amounts agree, timing and scope checks still matter.
- If validation fails, use the source label and row number to inspect that input. The script produces no partial report. After correction, rerun all sources. If script execution is unavailable, use exact decimal arithmetic in an approved tool for a small, reviewable dataset, with the same keys and tests. Otherwise show the mapping and controls as a provisional workpaper.
- Present exact amounts, a status and open exceptions per settlement. Document timing only when corroborated by the appropriate dates and subsequent clearing evidence. Avoid automatic journal entries or operational adjustments from the report.

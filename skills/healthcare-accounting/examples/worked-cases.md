# Fictional acceptance cases

## Enterprise source handling

- An accountant in an approved work tenant supplies an authorized claim-level A/R export with patient and claim identifiers. Review the requested exceptions and retain the identifier needed for follow-up in the authorized internal workpaper. The presence of PHI alone requires no substitute export.
- The accountant provides an authorized payroll register to explain a single compensation variance. Use the employee-level rows needed to trace the difference. For a summary circulated to a broader approved audience, use aggregate amounts where sufficient.
- The accountant supplies authorized remittance data with extra fields. Review the evidence in the tenant, then derive the batch columns for the cash helper. Use an approved parser or validated export if the source is raw 835.
- The accountant asks for public payer policy research while reviewing a patient case. Use generic policy terms for any search and keep the source record and identifying values within the authorized tenant. If a request would send sensitive details to an unapproved destination, keep the internal analysis moving and explain the specific destination limit.

## Three-source payer cash

Use the three example CSVs with the cash reconciliation procedure and an October 31, 2026 cutoff. These are fictional batch-level totals.

| Entity and settlement | Expected cash | Bank | GL | Expected result |
|---|---:|---:|---:|---|
| DEMO-A 001 | 1,125.00 | 1,125.00 | 1,125.00 | Agrees. Include both bank rows. The PLB decreases expected cash by 75.00. |
| DEMO-A 002 | 475.00 | 470.00 | 480.00 | Bank minus expected -5.00, GL minus bank +10.00, GL minus expected +5.00. Investigate all three measures without double-counting their impact. |
| DEMO-A 003 | 300.00 | 300.00 | 300.00 | Exact amounts agree. The dates cross cutoff. Inspect appropriate clearing and posting evidence. |
| DEMO-A 004 | 0.00 | 0.00 | Missing | GL leg and GL differences are null. Present zero remains a value. |
| DEMO-A 005 | -100.00 | -100.00 | -100.00 | Signed negative amounts agree. Verify the nature of the reversal if the workpaper requires it. |
| DEMO-B 001 | 200.00 | 200.00 | 200.00 | Agrees. Separate entity from DEMO-A 001. |
| DEMO-B 009 | Missing | Missing | 10.00 | Missing remit and bank. Only observed date is after cutoff. |

Expect 7 settlements and 4 flagged. The remit has 6 rows, claim payments of 2,050.00, provider adjustments of -50.00 and expected cash of 2,000.00. Bank has 7 rows and 1,995.00. GL has 6 rows and 2,015.00. The inputs include subsequent days. Those totals cannot be presented as October-only cash.

## Expense accrual

Fictional entity has an approved fixed-price October service costing 12,000.00. Evidence confirms October acceptance and 7,000.00 already booked for that same service. No other related liabilities or credits are evidenced. The residual is 5,000.00. Draft debit to applicable service expense and credit to accrued liabilities of 5,000.00 each, subject to chart mapping and approval. Review the subsequent invoice and reversal policy. If service receipt evidence is missing, show the estimate and missing evidence before drafting the entry.

## Patient revenue and credit loss

A fictional method assumes 1,000.00 of charges for completed services. An approved rate and estimation method support a 350.00 contractual reduction and a separately estimated 50.00 implicit concession. With no other adjustments, initial net revenue is 600.00 under the stated assumptions. A later 30.00 shortfall is an open classification question. Ask for evidence of a changed contract or price estimate versus a deterioration in credit risk on the recognized amount. Keep the initial bridge and subsequent item distinguishable. No entry for the shortfall is supported by the fact pattern alone.

## Budget variance

A fictional clinic's accrued medical supply expense is 125,000.00 against an approved 100,000.00 budget for the same period and entity. The difference is 25,000.00, 25% unfavorable under the stated expense convention. Without purchase, volume and unit-cost evidence, report the amount and request the driver detail. With a zero comparison, show the dollar difference and mark the percent unavailable.

# Analysis brief field contract

Populate this generic template from authorized evidence. Use Needs confirmation for material open choices and Not provided for optional details.

| Field | Capture |
|---|---|
| Objective | Specific question, not only "find insights" |
| Decision supported | Intended use and human reviewer; high-impact use requires review |
| Approved input scope | Authorization/classification status; source filename/title, sheet/table, table/range and version/as-of date when known, expected export and population coverage |
| Grain, key and joins | Meaning of one row, confirmed key or key to validate, and join type/cardinality/null and unmatched handling when relevant |
| Metric definitions and units | Formula, unit, numerator, denominator or valid n, weighting, approved rule and handling for missing/suppressed values |
| Population and period | Inclusion/exclusion criteria, timezone, time boundaries, comparable cutoff and completeness |
| Comparison | Comparable groups/periods; target only if supplied and approved |
| Proposed method | Simplest valid approach; assumptions and why it fits |
| Quality gates | Required validity, completeness, uniqueness and join checks; stop criteria |
| Computation and reconciliation | Execution route and availability, evidence of table read, counts, controls, totals and tolerances |
| Deliverable | Table/report/chart specification or confirmed file export |
| Limitations | Bias, missingness, disclosure restrictions, unavailable fields or execution |
| Next step | One safe action or material clarification; no invented owner |

## Synthetic example

Question: Did the completion rate change between January and February 2026 across two fictional service groups?
Grain: One month/service-group aggregate. Key: month + service_group.
Metric: Completed units / eligible units, pooled by summing both fields before dividing.
Scope: Expect six source records in the companion fictional example, of which four fall in January and February. Verify the actual read and filter before reporting.
Limitations: Two months describe change, not seasonality or a causal effect. No operational target supplied. Complete analysis requires verified calculation and row coverage.

## Review before execution

Confirm data authorization, the business definition, comparable periods, blank/zero treatment and whether group breakdowns are safe. A complete brief is not evidence of execution or approval.

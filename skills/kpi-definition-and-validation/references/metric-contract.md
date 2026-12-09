# KPI contract and check sequence

| Field | What to write |
| --- | --- |
| Purpose | Decision, reader, and interpretation. |
| Grain and key | Entity measured, time basis, unique ID or approved composite key, and group dimensions. |
| Eligibility | Qualifying status, time boundary, exclusions, and handling of unknown eligibility. |
| Numerator or outcome | What counts as a success, event, amount, or duration. Define whether it must be a subset of the denominator. |
| Denominator or aggregation | Population, weighting, units, and how subgroup results combine. |
| Quality policy | Duplicate precedence, unresolved conflicts, blank outcomes, invalid records, and amount of missing data. |
| Presentation | Zero-denominator handling, precision, percent versus percentage points, and rounding order. |
| Evidence and tests | Definition owner or supplied reference, worked example, counterexamples, and expected values. |

Keep provisional and publishable values visibly separate. Count eligible records with unknown outcomes in a known-denominator total, but withhold the certified rate under the bundled checker's strict policy. If a user requests a complete-case rate, report the narrowed denominator and excluded share beside it. Separate observed data-quality issues from judgments about staff or performance.

## Optional local rate checker

Run the checker on one UTF-8 CSV. Supply exact column names for the unique row key, eligibility, and outcome; optionally supply a group column. The two flags are `yes`, `no`, or blank; matching is case-insensitive after outer whitespace is removed. A blank flag is unknown. Use a named column for each input. Rows with blank group names fall into the reported unspecified group.

The helper treats every eligibility decision as unresolved if a selected key has contradictory rows. With no collapse flag, repeated keys are quarantined. An explicit collapse flag removes repeated rows only when every parsed field matches. Conflicting repeated keys remain quarantined. Missing keys and unresolved duplicates withhold the total rate and the rates of groups that contain their rows. A blank eligible flag, invalid eligible flag, or unknown eligible outcome withholds the affected rate. Ineligible rows do not affect outcome counts. A zero approved denominator produces a null rate. The helper returns input counts, row locators, issue reasons, known counts, and group/overall rates. It reports rates as percentages rounded to two places for diagnostic display.

For qualified complex measures, use the contract and independently check calculations. Whenever rounding or missingness is important, give the unrounded expression and quantify the possible effect of the disputed case.

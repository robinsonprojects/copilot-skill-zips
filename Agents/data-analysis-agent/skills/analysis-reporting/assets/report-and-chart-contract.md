# Report and chart field contract

Fill from authorized evidence. Use Not provided for optional details, Not computed for unavailable calculations and Not rendered for unavailable charts.

## Answer
One or two sentences addressing the actual question. State if the answer is limited to a sample or remains unverified.

## Scope and method
Source filename/title and sheet/table when known; as-of/version if supplied; inspected rows/coverage; grain; population/filters; periods; metric/formula; numerator/denominator; missingness/exclusions; execution route/status; rounding and reconciliation.

## Key findings
Default maximum five relevant findings. Separate interpretations/hypotheses from observations.

| metric | population_or_group | period | value | unit | denominator_or_valid_n | source_locator | computation_status |
|---|---|---|---|---|---|---|---|

Use Verified for reconciled results, including when valid only for inspected rows. Label other rows Supplied unverified, Not computed or Undefined as appropriate. Keep scope and status visible when adjacent rows have different statuses.

## Quality and limitations
Observed quality issues, untested checks, missingness, sample/coverage limits, composition/confounding/seasonality, uncertainty, disclosure restrictions, and what the results cannot establish. No causal or statistical significance claim without appropriate validated evidence.

## Next step
One safe action with human review where needed. No invented owner, target or approval.

## Optional chart specification

| Field | Requirement |
|---|---|
| title | Question and population/period, not an unsupported conclusion |
| chart_type | Justified bar/line/scatter/distribution; no chart of unavailable values |
| x_axis | Field, category/order and period if applicable |
| y_axis | Metric, unit, denominator if a rate |
| units | Count, currency with confirmed basis, proportion, percent or pp; no ambiguous percent labels |
| scale | Zero baseline for bars; any truncated time-series scale disclosed |
| series | Groups and aggregation; avoid identifiable sensitive breakdowns |
| filters | Exact included population; visible UI filtering alone is not formula scope |
| time_basis | Boundaries/timezone/completeness when relevant |
| denominator | Eligible population/valid n and pooled vs subgroup weighting |
| missing_value_behavior | Leave gaps for undefined or unavailable values. Preserve measured zeros and avoid joining a line through a gap |
| source_locator | Plain title/filename and verified table/sheet location |
| accessibility | Direct labels, meaningful alt text, color-independent cues |
| rendering_status | Specification only - Not rendered, or actual confirmed rendering result |

If values are uncomputed, show an outline, not a chart with invented points. Check plotted values and labels against the verified table. Check filenames and availability before claiming an attachment. Apply disclosure rules to any underlying chart data or summary tables, including values derivable from totals.

# Fictional fulfillment KPI acceptance cases

Use one record per request. Eligible requests met the target when `met` is yes. Exclude confirmed ineligible requests; report unknowns. The source fixture explicitly supplies permission to collapse only identical parsed rows for a request. Quarantine contradictory duplicates. The cutoff and meaning of the eligibility and outcome flags are declared for this exercise only.

| Check | Expected result |
| --- | --- |
| Input rows | Nine data rows, excluding the header. |
| Duplicate handling | Collapse one exact R1 repeat. Quarantine both R6 rows, which disagree. |
| East | 2 successes over 3 eligible requests, 66.67%. R3 is confirmed ineligible. |
| West | One known eligible request (R5) and no confirmed success. Outcome missing for R5. R6 conflicts. R7 eligibility is unknown. West rate remains unavailable. |
| Overall | Four known eligible requests and two confirmed successes. This is partial evidence. Withhold the overall rate. |
| Without explicit collapse | R1 remains quarantined. Withhold East and overall rates. |
| Empty or all-ineligible sample | Zero approved denominator and unavailable rate. |
| Fully valid uneven groups | If East is 2/3 and West is 1/1, overall is 3/4 = 75.00%, not 83.33% from averaging the group rates. |

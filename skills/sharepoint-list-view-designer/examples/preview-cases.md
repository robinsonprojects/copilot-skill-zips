# Fictional equipment review

This scenario uses a single-choice ReviewState field and a date/time TargetDate field. In the first pass the meaning of a warning-colored row is **active work past its target date**. The ReviewState column remains visible with its status text, and TargetDate remains visible. If urgency matters, pair the row emphasis with a separately visible text status such as a verified due-date column label instead of relying on color alone. Compare against the time the test view is actually rendered.

| Title | ReviewState | TargetDate | Expected badge and row |
| --- | --- | --- | --- |
| Desk lamp | Open | Yesterday | Badge displays Open. Row gets warning emphasis. |
| Supply cart | Waiting | Tomorrow | Badge displays Waiting. Row keeps default rendering. |
| Marker tray | Waiting | Yesterday | Badge displays Waiting. Row gets warning emphasis. |
| Notice board | Closed | Yesterday | Badge displays Closed. Row keeps default rendering. |
| Wall clock | Open | Blank | Badge displays Open. Row keeps default rendering. |
| Spare labels | Blank | Yesterday | Badge displays No status. Row keeps default rendering. |
| Example fixture | Deferred | Yesterday | Badge displays Deferred without an asserted completion state. Row keeps default rendering. |

The last row is an unknown-label test. If the column settings prevent a value outside the existing choice list, simulate this case using a disposable fixture with Deferred available as a choice. The boundary is strict `<`, so an exactly equal timestamp should not count as late.

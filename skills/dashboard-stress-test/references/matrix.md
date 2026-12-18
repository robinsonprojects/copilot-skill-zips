# Dashboard test matrix

The six fictional rows represent separate requests. Count by ID. Amount uses whole units. Sum known amounts and report missing amounts separately. A blank amount is unknown. A credit is negative. Open share is open rows divided by all matching rows. Display no rate for an empty selection.

| Selection | IDs | Count | Known sum | Missing | Open share |
|---|---|---:|---:|---:|---:|
| All or reset | A1 through A6 | 6 | 1125 | 1 | 3/6 |
| East | A1, A2, A3 | 3 | 100 | 1 | 2/3 |
| East and Open | A1, A3 | 2 | 100 | 1 | 2/2 |
| West | A4, A5 | 2 | 25 | 0 | 1/2 |
| West and Open | A4 | 1 | -25 | 0 | 1/1 |
| North and Open | none | 0 | no data | 0 | unavailable |

1. Confirm A2 shows a genuine zero and A3 stays unknown. The two East desks have similar names. A filter on an individual label must preserve the correct ID.
2. If supported, sort known amounts ascending. Expect A4, A2, A5, A1, A6. Check the stated blank placement separately. Sorting must preserve row identity and totals.
3. Use a wide view (1440 CSS pixels), a narrow view (375 CSS pixels) and 200% browser zoom if available. Record actual sizes. Check the end of A5’s long label, the sign on A4, A6’s thousands separator and a keyboard path to reset. A tooltip that requires a mouse is insufficient.
4. Try East, Open, West, North, then reset. Keep Open active between regions. Check no stale East values remain. If a combination is disabled, record the behavior and use another reachable empty case.
5. For a duplicate-key challenge, propose a second A1 in a fresh test scenario. Resolve the duplicate policy before accepting a new count. For pagination, propose enough unique IDs to cross one page boundary. Do not report these as executed without evidence.

## Report row

Case and viewport • steps • expected • observed and locator • status • impact • fix and retest. Record untested controls separately from observed failures.

# Action Register input format

Pass a UTF-8 JSON object with two arrays, `actions` and `unresolved_items`. Both keys are required and either array may be empty. Array order is preserved. The writer adds row identifiers and validates the data shape. Compare the evidence with the source before exporting.

## Action rows

| Field | Value |
| --- | --- |
| `action` | Required text with a verb and a clear deliverable. |
| `owner` | Stated owner as text, or `null` when unresolved. |
| `due_date` | Confirmed date in `YYYY-MM-DD` form, or `null` when unresolved. Dates use the Excel 1900 date system and must be January 1, 1900 or later. |
| `status` | `"Open"`, `"In progress"`, `"Blocked"`, `"Complete"`, `"Canceled"`, or `null` when the source does not establish a status. |
| `unresolved_details` | Explanation of missing or disputed information, dependency, or confirmation needed. Use `null` when there is nothing to flag. Required when the owner or date is `null`. |
| `source` | Document title or file name and a useful source location when available. |
| `source_excerpt` | Short verbatim excerpt that supports the row. |

## Unresolved item rows

| Field | Value |
| --- | --- |
| `item` | The question, decision, or proposed work awaiting confirmation. |
| `source` | Document title or file name and a useful source location when available. |
| `source_excerpt` | Short verbatim excerpt that supports the item. |

All listed fields are required. Use JSON `null` for eligible blank cells. Use one line per passage in `source_excerpt` when a row needs multiple passages, with corresponding locations in `source`. Each string must contain non-whitespace text and fit within Excel’s 32,767-character cell limit. Keep source excerpts short enough to scan in a filtered sheet.

See [the fictional JSON](../examples/action-register.json) and [its source notes](../examples/meeting-notes.md) for a complete example.

# Office report input

Supply one UTF-8 JSON object. Keys are case-sensitive. Use plain text and LF paragraph breaks (`\n` in JSON). Omit unknown optional fields. The exporter rejects unknown fields, duplicate object keys, invalid references, and oversized values with a validation error. Dates use the Gregorian calendar, in `YYYY-MM-DD` format, from `1900-01-01` onward.

## Top-level fields

| Field | Meaning | Limit |
| --- | --- | --- |
| `title` | Required report title | 100 characters on one line |
| `as_of` | Optional date to which the report applies | ISO date |
| `summary` | Optional main answer and relevant scope | 1,200 characters, up to 12 lines |
| `decision` | Optional decision or recommendation for the reader | 500 characters, up to 6 lines |
| `findings` | Optional array of findings | 100 records |
| `actions` | Optional array of actions | 200 records |
| `sources` | Optional array of source references | 80 records |

Include at least one summary, decision, finding, or action. The input file may contain up to 512 KiB. [The fictional intake pilot](../examples/intake-pilot.json) shows all three record types.

## Finding fields

| Field | Meaning | Limit |
| --- | --- | --- |
| `id` | Required finding ID | 1–16 characters starting with an ASCII letter, then ASCII letters, digits, underscores or hyphens |
| `title` | Required finding headline | 100 characters on one line |
| `detail` | Required finding and its relevant context | 900 characters, up to 10 lines |
| `evidence` | Required evidence status | `supported`, `inference`, or `unresolved` |
| `source_ids` | Source IDs supporting or informing the finding. At least one is required for `supported`. | Up to 8 distinct IDs from `sources` |
| `qualification` | Optional uncertainty, scope limit, or conflict | 350 characters, up to 5 lines |

## Action fields

| Field | Meaning | Limit |
| --- | --- | --- |
| `id` | Required action ID | Same rules as finding IDs |
| `task` | Required action description | 400 characters, up to 5 lines |
| `owner` | Optional person or role assigned to the action | 70 characters on one line |
| `due` | Optional confirmed due date | ISO date |
| `status` | Optional known status | 40 characters on one line |
| `finding_ids` | Optional references to related findings | Up to 8 distinct IDs from `findings` |
| `notes` | Optional implementation detail or condition | 400 characters, up to 5 lines |

## Source fields

| Field | Meaning | Limit |
| --- | --- | --- |
| `id` | Required source ID | Same rules as finding IDs |
| `title` | Required human-readable source title | 150 characters on one line |
| `locator` | Optional page, section, date, row range, or approved plain-text URL | 300 characters, up to 3 lines |

IDs must be unique within each record type, including case variants. Use the exact ID spelling in references. Supply locators and qualifications that let readers trace the evidence and understand its limits. The script validates references inside the report.

## Generated files

- **Word brief** uses native title and heading styles, with sections for the summary, decision, findings, actions, and sources when supplied. Unknown action owner, date, and status display as Unassigned, Unscheduled, and Unspecified.
- **Excel tracker** opens to Actions if present, then Findings or Overview as applicable. Actions, Findings, and Sources are editable Excel tables with filters and frozen headers. Known action due dates are Excel dates. Unknown action fields remain blank. Overview holds the title, as-of date, summary, and decision when supplied. The script stores source values as plain text so any formula-shaped values stay as text.
- **PowerPoint deck** uses a widescreen cover and editable native text with slides for the supplied summary, decision, findings, actions, and sources. Longer material can continue on additional slides. Build limits are 50 slides and readable headings. If validation flags a long heading, shorten it while preserving its meaning or choose Word.

The script builds one file for each invocation. The output directory must exist and the output filename must be new. It reports errors instead of silently cutting records or content to fit. Source locators appear as text.

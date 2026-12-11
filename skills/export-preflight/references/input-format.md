# Input and output

Use a bounded, approved UTF-8 CSV or XLSX table. Select a visible worksheet for multi-sheet files. Hidden rows or columns in the selected XLSX sheet block the scan. The first row is the default header. The header-row option accepts 1–100. Headers are unique, nonblank plain text. CSV rows must align to the header. Blank rows are skipped. For the standard JSON route, inputs are limited to 12 MiB, 20,000 rows, 80 columns, and 500,000 cells. Formulas and error cells are never evaluated or copied.

The JSON policy has a columns list. Each entry has four fields:

- `header` is the exact source header, including case or spaces.
- `key` is a unique dashboard identifier starting with a letter. Use letters, digits, underscores, or hyphens, with at most 64 characters.
- `label` is the approved neutral name for display, up to 100 characters.
- `type` is text, number, or date. Text is limited to 160 characters on one line. Numbers are plain finite scalars within the dashboard range. Dates use YYYY-MM-DD. Blank values become null.

Every source column outside the allowlist is reported as unexpected and excluded. Reports show column positions, approved keys and flag totals. They omit raw headers and data values. Signals include identifier-associated headers and patterns for email addresses, North American telephone numbers, formatted US Social Security numbers and explicitly labeled identifiers. The checks can miss real names, international formats, unformatted IDs and combinations of ordinary fields that identify a person. Ordinary data may match a pattern. Resolve flags by adjusting the approved scope or sanitizing the source.

The dataset contains only columns and rows. The object fits the v4 HTML Dashboard Builder contract under `datasets.<id>`. Supply source and scope in the enclosing dashboard configuration. Review the actual extracted values before creating or sharing the report.

## Streaming analysis handoff

Use python3 scripts/preflight.py --stream --input input.csv --policy policy.json --report screening.json --dataset approved.csv. This path supports one UTF-8 CSV or visible XLSX sheet, 30 MiB, 320 MiB expanded, 256 columns, header through row 1,000 and 1,100,000 subsequent row positions. Hidden Excel rows or columns block the run. Use exact source headers. Preserve leading zeros as text. Pass only confirmed analysis keys, unique ignoring case. Provide fresh output paths on the same volume.

The CSV has approved keys in policy order and contains no unselected fields. Entirely blank source rows are counted and skipped. An empty projection of a nonblank row remains a blank record. Source rows read equal omitted blanks plus output rows on success. Review flagged fields and the full audience scope. Formula-like text blocks this CSV route. Numeric negatives remain numeric. Do not open the CSV as a spreadsheet. Use the analysis tool directly and review its exclusions and precision checks. An output above 30 MiB requires a smaller approved scope. A failed run may produce diagnostics only. A matching hash detects accidental substitutions and does not prove approval.

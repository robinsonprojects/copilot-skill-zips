# Analysis contract

## Scope and inputs

Process one UTF-8 CSV or one visible worksheet in one .xlsx. Use one contiguous named header row with unique field names. The helper scans to the last represented record and reads all rows in the selected worksheet, including rows hidden or filtered in Excel. Other worksheets remain outside scope. For CSV, row locations are logical records, so a quoted multiline cell counts as one record.

| Option | Meaning |
| --- | --- |
| `--measure` | Repeat one to three times for distinct columns with plain numeric values. This is a sum and descriptive statistics over included rows. Use values-only input for fields that ordinarily contain formulas. |
| `--group` | Optional, up to two exact field names. Whitespace in labels is trimmed, case stays significant, and blanks are preserved as an empty group key. Text identifiers retain leading zeros. |
| `--where` | Optional, up to five exact text comparisons combined with AND. Each uses `Heading=value`. Whitespace at the edges is trimmed and comparison is case-sensitive. An empty value matches a blank. Excel dates are represented as ISO text. |
| `--sheet` and `--header-row` | Use the exact visible XLSX worksheet if there is more than one. The default header row is 1. |
| `--batch-rows` | Reporting interval, normally 50,000 source records. A batch is a section of one streaming pass. It does not split or modify the input file. |
| `--output` | Optional new .xlsx path. The workbook contains values-only Summary, Groups, Batches, and Exclusions tabs. Without it the command prints compact JSON. |

Input limits for this helper are 30 MiB per file, 320 MiB expanded XLSX content, up to 256 named columns, and 1,100,000 row positions following the header. The tenant may limit file upload, runtime, or attachment delivery separately.

## Row reconciliation

Every observed row goes into exactly one category.

- **Blank.** All fields are empty or whitespace.
- **Excluded, invalid shape.** A nonblank CSV row has the wrong number of fields, or an XLSX row has data beyond the named columns. XLSX cells missing within the header width count as empty.
- **Filtered out.** The row shape passes and at least one valid filter does not match. Row metrics for this record are outside the requested analysis.
- **Excluded, field issue.** The relevant filters or selected analysis fields are unusable, or any required measure is empty, nonnumeric, or outside supported precision. A formula or Excel error in a selected field is reported. The run does not recalculate the workbook.
- **Included.** The row passes all filters and all requested measures are usable. Every measure shares this denominator. Run measures separately if they should have different eligible populations.

The script reports a primary exclusion reason and the first five source row locations per reason. Row duplicates are kept as source records. The helper aggregates the selected table without cross-file joins or inferred deduplication.

## Totals and groups

Sums are calculated with exact decimal arithmetic from the accepted input numbers. Minimum and maximum are from included records. Means are calculated from each exact sum and included row count, rounded to six decimal places. An empty result has zero included rows, a zero sum, and empty minimum, maximum, and mean.

Use plain numeric input with no currency symbols, percent signs, or grouping separators. Numeric values must have magnitude less than 10^18 and no more than 10 fractional digits. XLSX calculations use the numeric representation returned by the workbook reader. Review source precision where it matters.

Each metric's total and counts reconcile against all batch rows and, when available, the complete group list. Groupings with more than 1,000 distinct included keys are withheld as a whole. The overall totals and batch ledger still complete. Choose fewer group fields or an explicit filter to make narrower grouped summaries.

The workbook stores any result exceeding Excel's 15 significant digits as literal text so the digits survive. The JSON reports decimal results as strings. It previews only a limited number of group and batch entries, using the first and last records if truncated. Keep `preview_truncated` visible in the handoff. For full group or batch tables, use the workbook.

## Limits and blockers

A run that hits an input or parse failure returns an error without a finished report. Retry with a stable approved value-only extract if a workbook changes during reading or contains unsupported analysis fields. The skill reads only the supplied local input and optionally creates a new local report. It does not edit the source, invoke connectors, or make network calls.

The optional --screening-report checks a screened-csv-v1 report against the input digest, exact field keys, row count and projected blanks. Analyze with header row 1. Locations refer to the approved extract. Matching the supplied report does not establish identity, source authority or sharing rights. Keep the original report for the source blank count.

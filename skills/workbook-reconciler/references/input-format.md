# Comparison contract

Supply a Before and After file as UTF-8 CSV or XLSX. Inputs can be mixed. The before-sheet and after-sheet options select exact visible worksheet names. Use them when the file has multiple visible worksheets. The before-header-row and after-header-row options default to 1 and accept 1–100. The selected tables must have unique nonblank text headers. A sheet with hidden rows or columns, formulas, or error cells requires an approved visible-only values copy. Each input is limited to 12 MiB, 20,000 data rows, 80 columns, and 500,000 cells.

Use `--key` once per component of the key. The same exact headers must be present on both sides. A row with a blank key component is listed in Missing Keys. A duplicate on either side quarantines all occurrences of the key on both sides and keeps them out of the ordinary match count.

By default the CLI compares shared non-key columns. Use repeated `--field` options to compare a narrower set. Columns lists fields that exist on just one side and any shared fields outside an explicit selection. Added and Missing retain the input fields. Changed has one line per changed field with both row locations. Duplicates includes all occurrences with their source rows and available values. The summary checks that every input row is accounted for exactly once.

Matching and comparison are case-sensitive. Source text is preserved, including spaces and leading zeros. Native numbers, Booleans and dates use canonical text when compared across formats. Use text keys in XLSX to preserve identifier formatting that Excel stores only as a display format. A midnight datetime compares as a date. The skill compares stored values and plain data rather than formatting, formulas or device time zones. CSV row locators count logical records, so quoted line breaks do not increase the row locator.

The workbook is a snapshot. Spreadsheet text is written as literal cell content. Review all included data for the intended audience.

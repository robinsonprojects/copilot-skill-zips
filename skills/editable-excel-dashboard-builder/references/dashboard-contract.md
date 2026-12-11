# Excel dashboard contract

## Input

Use a UTF-8 CSV or an approved .xlsx with one explicit table, unique column headings and no hidden rows or columns in the selected XLSX sheet. Select one categorical text field, one numeric value field, and optionally one ISO date or Excel date field. Use exact column names. The input reader limits source files to 12 MiB, 20,000 rows, 80 columns, and 500,000 cells. The workbook charts support up to 24 categories and 60 dates per run.

Selected cells must already contain values. Supply a values extract for source formulas. Categories must be nonblank text up to 80 characters. Blank numbers, nonnumeric text, unsupported formula cells, invalid dates, and empty categories go to the exclusion log. Zero and negative integer or decimal values are allowed. Category labels are normalized for case and surrounding whitespace. Date grouping uses exact dates. The builder uses a sum rather than inferring an aggregation from the metric label.

## Workbook

- **Dashboard** shows the included total, row count, excluded source count, coverage checks, and editable native Excel charts.
- **Data** holds only selected fields and source row numbers in the DashboardData Excel table.
- **Category Summary** and optional **Date Summary** use formulas tied to the table. Excel recalculation reflects edited values or additional table rows for already charted categories or dates.
- **Excluded Rows** lists physical source row numbers and reasons. The dashboard flags blank/nonnumeric measures after edits and rows outside the chart's initial categories or dates.

To refresh using ordinary Excel, edit the Data table or append rows inside it, then recalculate in the intended Excel client. Rebuild the dashboard for new groups or dates and imported snapshots needing source review. The workbook is an editable snapshot with workbook-local formulas. Analyze pasted tables manually if file generation is unavailable. Keep underlying data, exclusions, and reconciliation available in that fallback.

Input labels are written as literal strings even if they resemble formulas or links. All workbook formulas are generated from fixed local references. The script makes no changes to the original workbook or other files.

## Rate mode

The tabular rules above apply to sums. For rates supply an approved kpi-rate-v1 JSON from the checker with 1 to 24 groups. Confirm its origin separately. The builder checks totals, statuses and percentages but cannot establish authenticity. The chart compares known counts, including partial counts. The table calculates each available rate and the overall rate from counts. Group edits recalculate the existing population. A source review flag continues to suppress the rate until the source is checked again. Rebuild for membership changes. Test 2 of 3 plus 1 of 1 for 75% overall, and verify that 0 of 0 is unavailable while 0 of 10 is 0%.

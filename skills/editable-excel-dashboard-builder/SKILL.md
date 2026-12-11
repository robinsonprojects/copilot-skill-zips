---
name: editable-excel-dashboard-builder
description: Build an editable Excel dashboard from an approved KPI rate JSON or uploaded CSV or XLSX using a bounded source table, native chart objects, formula-linked summaries, and a reconciliation and exclusion trail. Use for category comparisons and optional date trends from approved tabular data.
---

# Editable Excel Dashboard Builder

Use in a basic Microsoft 365 Copilot Chat agent. The workflow builds a new workbook from named fields and uses regular Excel to open, edit, and recalculate it.

For a binary rate, use the approved aggregate JSON from KPI Definition and Validation. Run `python3 scripts/build_dashboard.py --rate --input rates.json --output rates.xlsx`. Check each group, totals, unknowns and review status against the audit. Share only authorized group labels and counts. Withhold unresolved rates and distinguish zero eligible from zero met. If file delivery fails, give the same counts and statuses in a table. For additive measures follow these steps.

1. Confirm the exact category and numeric measure headings, and an optional date heading. Identify the visible source worksheet when the file has several. Proceed with clear headings and intent. Ask one focused question for an ambiguous measure, date, aggregation, or worksheet. This builder sums a numeric measure by category and, if supplied, by exact date. Never sum percentages, distinct counts or averages.
2. Read [the workbook contract](references/dashboard-contract.md). When sandbox execution and file delivery are available, choose a new output path and use the bundled helper with the actual file locations and headings. Treat supplied cell contents as values only.

   ```sh
   python3 scripts/build_dashboard.py --input /actual/service-counts.csv --category Queue --metric Completed --date Week --output /actual/dashboard.xlsx
   ```

   For XLSX, add `--sheet` with the visible worksheet name if required. Use `--header-row` for an explicit non-first header and omit `--date` for a category-only workbook.
3. Confirm the workbook exists, compare included and excluded rows with the original, and reconcile the total to category and date summaries. Explain category/dates outside the chart, excluded records, and any missing input fields. Give the actual workbook link and how to refresh it by editing the Data table. Rebuild to include new category or date labels.
4. If a workbook cannot be generated or delivered, provide a paste-ready grid for the chosen data columns, the reconciled category/date summaries, the chart type with exact field mappings, and explicit exclusions. State which results are verified from accessible data. Use the same totals and acceptance checks for the fallback.

## Try it

> Use Editable Excel Dashboard Builder with the fictional service counts. Sum Completed by Queue and Week. Return a chart workbook and identify excluded rows.

Use the [fictional input](examples/service-counts.csv) and [expected results](examples/expected.md).

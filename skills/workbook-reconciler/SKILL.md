---
name: workbook-reconciler
description: Compare two supplied Excel or CSV snapshots by a confirmed record key and return a downloadable Excel workbook of added, missing, changed, duplicate and missing-key records. Use for export-to-export reconciliation, before-and-after checks and exception review.
---

# Workbook Reconciler

Use when the user wants to compare two exports. Identify **Before**, **After**, snapshot dates, the matching key or composite key, and which shared fields to compare. Ask for an unambiguous key rather than guessing from row number, display names, or apparent schema. Use only approved snapshots and disclose the comparison scope.

1. Read [the comparison contract](references/input-format.md). Choose the exact visible worksheet and heading row for each XLSX when needed. Confirm scope and compatible header names. For different headers, request a confirmed mapping and use values-only normalized copies. Keep original files available for review.
2. Locate the uploaded skill directory and run the offline CLI. Use the actual file paths. Repeat `--key` for a composite key and `--field` for an explicit list of comparison fields.

   ```sh
   python3 scripts/reconcile.py --before /actual/before.csv --after /actual/after.xlsx --after-sheet Snapshot --key Record --output /actual/reconciliation.xlsx
   ```

   It uses the sandbox's openpyxl. Keep the companion `scripts/tabular_input.py` in place. Use a new output path. For a shared workbook confirm the audience and use explicit --field choices. Every tab defaults to keys and compared fields. With no --field that includes all common columns. Only include extra exception detail via repeated --output-field when specifically authorized. Review the keys themselves and all exported tabs. Use --full-detail only for an authorized request covering all source fields.
3. Check both row balances, compare the summary with the workbook tabs, and spot-check a changed value and a duplicate key. Explain schema drift, unresolved duplicate/missing keys and formatting limitations. Preserve differences in leading zeros. Do not call a Before-only record deleted unless the source process supports that inference. Keep formula and error cases visible as blockers to the comparison.
4. Return the actual downloadable workbook with the count of each outcome and any remaining questions. If file reading, package execution or file delivery fails, explain the specific gap. Give only a clearly labeled provisional summary if supported inputs are small enough to review manually.

## Try it

> Reconcile the two bundled fictional extracts using Record as the key. Give me the Excel workbook and tell me which keys need review.

Expect one added record (004), one missing record (001), one changed matched record (002, Status), one duplicate key (003, three quarantined rows), and one Before row with a missing key. The added record's note beginning with an equals sign remains literal text in Excel.

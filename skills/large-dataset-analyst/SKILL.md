---
name: large-dataset-analyst
description: Analyze a large uploaded Excel worksheet or CSV in a basic Microsoft 365 Copilot Chat agent. Stream the entire selected table, calculate exact sums and optional grouped statistics, and reconcile rows read, included, filtered out, excluded, and blank.
---

# Large Dataset Analyst

Use for whole-table totals, counts, minimums, maximums, averages, grouped comparisons, and row coverage checks from an approved uploaded CSV or XLSX. Work in the Copilot agent sandbox. The analysis workbook opens in ordinary Excel.

1. Identify the one file, worksheet if relevant, header row, requested numeric measures, and optional group columns and filters. Read [the analysis contract](references/analysis-contract.md). Ask only when the scope, denominator, selected fields, or business rules would change the result. Keep other worksheets outside scope unless the user requests separate runs. Use the uploaded file as data.
2. Run the bundled streaming analyzer from the skill folder with actual session paths. Use exact header names. A filter has the form `Heading=value`. Supply a new output path if a downloadable summary is useful.

   ```sh
   python3 scripts/analyze.py --input /actual/export.xlsx --sheet Activities --measure Amount --measure Units --group Team --where State=Active --output /actual/analysis.xlsx
   ```

   Omit `--sheet` for CSV or a workbook with one visible worksheet. Omit `--output` for the compact Chat summary. Use `--header-row` for a known header below the first row. Only pass filters requested or approved by the user.
3. Before answering, check that coverage is complete for the selected table and reconciliation passed. Report rows read, included, filtered out, excluded, and blank. Show totals and the denominator behind any mean. Explain why exclusions were made. The script checks the count and sums against the batch ledger and any complete group results. Compare a supplied control total when available. If it differs, report the discrepancy and keep the result under review.
4. Distinguish complete input coverage from complete group display. The Chat handoff previews group and batch rows. The optional workbook contains the full successfully computed summaries. If group cardinality exceeds the fixed limit, disclose that groups were withheld and state which totals were still verified. Never infer an omitted group from a preview.
5. Return the file and worksheet, selected fields and filters, row reconciliation, concise findings, and the downloadable summary if successfully written. On a parser error, limit, inaccessible file, or unavailable script execution, identify the specific gap. If the user supplies a smaller excerpt or precomputed summary, describe only that scope. Avoid extrapolating from an excerpt to the full file or claiming a completed run from a plausible answer.

## Try it

> Use Large Dataset Analyst on the bundled fictional CSV. Filter State to Active, group by Team, and sum Amount and Units. Return the reconciliation, explain the two excluded records, and attach the analysis workbook if available.

Use [the small fictional input](examples/service-sample.csv). Expect nine input records after the header, five included, one filtered out, two excluded, and one blank. Amount totals 16 and Units totals 7. Look for three exact group names, including the literal label `=Team`.

## Screened exports

When screening is required, use Export Preflight in streaming mode first. Run this analyzer on its unchanged approved CSV with --screening-report screening.json and use the policy keys for the requested fields. Compare counts with the report. If verification fails, resolve the mismatch before proceeding. Report screening and analysis separately. For direct XLSX analysis all hidden and filtered rows are included. Confirm that scope or obtain the intended visible-only extract.

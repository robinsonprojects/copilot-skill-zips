---
name: slide-data-snapshot
description: Convert a supplied CSV snapshot into a validated interactive-dashboard slide JSON and a data-quality report with explicit field mapping, aggregation and source hash. Use before creating data-driven interactive slides; this skill does not connect to live data or render the HTML presentation.
---

# Slide data snapshot v0.1.0

Produce a reliable static data slice for an explorable slide. This skill is self-contained for CSV-to-JSON conversion. Rendering uses interactive-slide-builder if installed; otherwise return the JSON and report for that renderer.

Read [references/data-rules.md](references/data-rules.md). Establish row grain, label, grouping field, additive numeric measure, unit and source/as-of date from supplied material. Ask when ambiguity changes meaning. Use an approved CSV export; do not assume access to an Excel workbook, SharePoint or Work IQ. If converting an uploaded workbook with available tools, confirm sheet and row count; disclose extraction limits. Never transfer workplace data to a personal account for this task.

Locate this uploaded package and use its script with an available Python interpreter. No network or packages are required:

```sh
python3 scripts/csv_to_slide.py --input /actual/path/data.csv --label Activity --group Team --value Hours --aggregate none --title "Activity snapshot" --unit hours --source-label "Approved CSV, as of YYYY-MM-DD" --output /actual/path/snapshot.json --report /actual/path/snapshot-quality.json
```

Use `--aggregate sum` only after confirming the measure is additive at the label/group grain. Without it, duplicate label/group pairs fail. Missing mapped values, nonnumeric, nonfinite, negative values and inconsistent rows fail rather than being silently discarded. Explain and resolve an error; do not return a fabricated success. The report preserves source hash, row counts, aggregation, decimal total and omitted columns. It doesn't prove the source is accurate or fresh.

Inspect the report and reconcile the total against the input and one group. The script embeds only the three mapped columns plus the source label/hash; other columns are excluded deliberately and listed in the report. Mention this selection when delivering. Revise title, body and notes to accurately explain the metric and limitations without changing its numerical meaning.

Deliver JSON and the quality report, then invoke interactive-slide-builder if available and requested to produce downloadable HTML. State source date, scope, selected fields, aggregation and no-live-refresh status. Never claim the script generated HTML, opened a browser, or executed in the tenant unless that happened.

Use a new destination for every output. If a filename is already taken, keep the existing file and retry with a new name.

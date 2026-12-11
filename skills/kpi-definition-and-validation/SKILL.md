---
name: kpi-definition-and-validation
description: Draft or validate a key performance indicator from supplied rules and sample data. Define grain, numerator, denominator, scope, missingness, duplicate handling, aggregation, worked examples, and expected results. Use for measures such as rates, counts, ratios, cycle time, and dashboard KPIs.
---

# KPI Definition and Validation

Use the user's definition, supplied source rules and sample data. Return a practical metric contract and worked checks in Chat. Distinguish facts visible in source material from assumptions, proposed definitions, and decisions the measure owner must confirm. Read [the metric contract](references/metric-contract.md).

1. Establish the decision the metric serves, the unit observed, the unique row key, population, time basis, filters, numerator and denominator (or aggregation rule), exclusions, units, rounding, and the order in which those rules apply. Record the source owner when supplied. Ask one question when an unresolved rule would materially change the figures.
2. Start with data health. Count input rows and distinct keys, then examine duplicates, missing keys, unknown eligibility, missing outcomes among eligible records, and out-of-scope rows. Distinguish missing, unknown, not applicable, and zero. If a timestamp boundary, status mapping, or deduplication policy is unknown, show its effect rather than choosing silently.
3. Calculate an example with explicit inputs and intermediate counts. Show group results and weighted overall results where relevant. For a rate over records, calculate the overall rate from total numerator divided by total eligible denominator. Show when the calculation would be undefined and how gaps affect decisions. If complete-case results are requested, label their population and show how many otherwise-eligible records were excluded.
4. Test ordinary, duplicate, missing, zero-denominator, and boundary cases as relevant. For count-based rates with pre-labeled eligibility and outcome, use the optional local checker against user-selected CSV input if available. The checker validates the binary flags and applies the documented duplicate policy. Show the intermediate values directly in Chat if the tool cannot run. For medians, durations, dollar ratios, and other grain rules, use the same manual contract and an independently worked example.

```sh
python3 scripts/check_rate.py examples/on-time.csv --key request_id --group team --eligible eligible --outcome met --collapse-identical
```

Use the collapse flag only after confirming the row grain and exact duplicate rule. The helper produces a local calculation. It does not verify that the labels or source records are authoritative.

## Return in Chat

1. Metric name and a one-line definition, followed by formula, eligibility, exclusions, unknowns, units, rounding, and source.
2. Reconciliation of input counts and test outcomes, including unknown or quarantined rows.
3. Worked calculation and expected edge-case results. Label the rate as unavailable when certified aggregation would require resolving records. Candidate counts can remain visible for correction.
4. Confirmed rules, proposed changes, and material decisions still open.

## Try it

> Validate the bundled fictional one-day fulfillment rate. Use one row per request, collapse only identical rows, and show how the unresolved West records affect its rate and the overall rate.

Use [the CSV](examples/on-time.csv) and [the fixture rules and expected results](examples/acceptance.md).

## Optional Excel handoff

After confirming that the audience may see each group label and count, add `--dashboard rates.json` to the checker command. Choose a fresh file. The export carries only aggregates, status and rate for 1 to 24 groups with printable names up to 120 characters. Keep the separate audit for exclusions and record issues. Use Editable Excel Dashboard Builder with `--rate` and this JSON. Check the source period, exclusions, group counts and overall status before sharing. Rebuild from the source to resolve issues.

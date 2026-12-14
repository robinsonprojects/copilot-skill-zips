# Generic descriptive methods

Choose the quantity the question intends to measure using confirmed business definitions. Execute through a confirmed tool or controlled workbook. These Excel drafts need validation on the mapped input.

| Metric | Definition | Guardrail |
|---|---|---|
| Record count | Number of included rows | Not necessarily distinct people/entities |
| Entity count | Count of distinct confirmed keys | Key, blank handling and repeated events must be agreed |
| Sum | Sum of valid included values | State units, missingness and exclusions |
| Mean | Sum / valid count | Not a pooled rate; describe skew and valid n |
| Median | Middle ordered valid value(s) | State missingness and quantile convention |
| Rate | Eligible numerator / eligible denominator | Pair components on the same eligible population and time window. A known zero denominator is undefined |
| Pooled rate | Sum of group numerators / sum of group denominators | Use equal-group or other weights only with a confirmed rule |
| Absolute change | Current - baseline | Same units; for a rate explain whether expressed as a proportion or percentage points |
| Relative percent change | (Current - baseline) / baseline x 100 | Zero baseline undefined; negative baselines require domain-specific interpretation |
| Percentage-point change | (Current rate - baseline rate) x 100 | Rates stored as proportions; label pp, not percent change |

## Excel draft for a validated aggregate table

Assume a confirmed Excel table named `Data` with numeric `completed_units` and `eligible_units`, no unhandled missingness, and nonnegative counts with completed <= eligible. These names apply to the synthetic fixture only until the user maps their own fields. Formulas include all rows, including rows hidden by UI filters; filtering the view does not scope these SUM formulas. For selected populations or periods use explicitly checked SUMIFS criteria or a filtered copy/PivotTable and reconcile its row coverage. Validate that every included pair has numeric, eligible components before summing. An all-blank range can sum to zero in Excel. Missing data must be resolved before interpreting the formula.

```excel
=IFERROR(IF(OR(ROWS(Data[eligible_units])=0,COUNT(Data[eligible_units])<>ROWS(Data[eligible_units]),COUNT(Data[completed_units])<>ROWS(Data[eligible_units]),MIN(Data[completed_units])<0,MIN(Data[eligible_units])<0,SUMPRODUCT(--(Data[completed_units]>Data[eligible_units]))>0),"Check inputs",IF(SUM(Data[eligible_units])=0,"Undefined",SUM(Data[completed_units])/SUM(Data[eligible_units]))),"Check inputs")
```

With records present, this draft flags incomplete, nonnumeric, negative and over-limit pairs. Check the grain, unique keys and whole counts separately. If no rows qualify, report Not computed. Keep text statuses out of numeric charts. A validated 0/0 row contributes zero to both pooled sums.

For numeric current and baseline proportions in B2 and C2, use these drafts only after checking both cells:

```excel
=IF(COUNT(B2:C2)=2,B2-C2,"Check inputs")
=IF(COUNT(B2:C2)=2,IF(C2=0,NA(),(B2-C2)/C2),"Check inputs")
=IF(COUNT(B2:C2)=2,(B2-C2)*100,"Check inputs")
```

Format the second result as percent; the third as a number labeled percentage points. Do not multiply by 100 twice. These drafts assume valid numeric inputs and comparable scope; blanks, errors and suppressed values must be resolved explicitly before use. `NA()` indicates an undefined case, not zero. Excel locale may require different argument separators. An undefined group rate can coexist with a valid pooled rate when its valid zero components are included and the pooled denominator is positive. Reconcile pooled numerators and denominators separately.

## Advanced work is a reviewed extension

- Inferential tests: define hypothesis/estimand, independent vs repeated observations, design, distributional assumptions, sample adequacy, effect size, uncertainty and multiple-testing handling. A p-value alone does not measure practical importance.
- Forecasting: require sufficiently long comparable time history, time-aware validation, baseline models, seasonality/drift assessment, uncertainty and leakage controls. Six aggregate rows over three months are not an operational forecasting training set.
- Regression/causal analysis: verify design, confounders, overlap, assumptions and validation. Observational association alone does not identify intervention effects.
- Predictive scoring: governance, approved inputs, fairness, privacy, holdout validation, performance monitoring and qualified review are prerequisites. This package produces no individual scoring model.

If required assumptions or computation are unavailable, describe the method as a proposal and the result as Not computed. Never invent confidence intervals, significance, predictions or causality.

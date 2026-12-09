# Chart choices
- Line: compare a measure across supplied dates. Requires date xKey, chronological categorical order, and explicit aggregation. Missing values make gaps. For monthly points supply a normalized first-of-month date only when it represents the source's month grain; do not fabricate daily observations.
- Grouped bar: compare categories, optionally split by seriesKey. Zero baseline and signed numeric values are preserved. Sum only additive measures; average only when an unweighted mean is appropriate.
- Heatmap: compare xKey/yKey combinations. Blank cells can mean no observations or missing-only numeric data; use the exact table to distinguish observed missing-only groups. Do not treat absence as zero.

Set unit to the displayed measure (for example Participants, USD, or Completion rate), not a generic Value label. A percent column uses fractional numbers; its formatter handles percent display. Counts use record units. Do not imply causal relationships from descriptive charts.

Legend selection and chart zoom are exploratory views; they do not recalculate page totals. The caption states this. Exact tables supply keyboard-readable values and observation counts. For proportional-time axes, scatter plots, statistical intervals, maps, stacked rates, or cross-chart brushing, explicitly adapt and test rather than inserting unsupported JSON options.

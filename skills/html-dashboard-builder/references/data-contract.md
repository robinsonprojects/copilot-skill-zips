# Legacy v1–v3 configuration (compatibility)

For new reports use section-contract.md and the sections format. The fixed limits below apply only to the retained legacy paths.

# Dashboard configuration, version 3.0.0

The v3 builder accepts the original base configuration plus the following extensions. Data Explorer and Advanced Charts share the base fields with the mode-specific differences below. The unchanged UI SDK v1 package does not accept the new extension fields. No field contains executable code. Keep the package's assembler, assets, and template together; run the assembler using the actual uploaded path. It validates inputs before writing the HTML file.

## Required fields

- `title`: nonempty string, up to 160 characters.
- `sampleData`: explicit `true` for fictional/demo data; `false` for supplied observations. The demo banner follows this value. Changing it does not make example records real.
- `source`: object with nonempty `label`; optional `asOf` and `notes` strings. Use an as-of value only when supplied or established from evidence. An omitted as-of value is displayed as not supplied.
- `columns`: 1–24 definitions with unique `key`, visible `label`, and optional `type`. Keys begin with a letter and contain only letters, digits, or underscores. A column type is `text` (default), `number`, `currency`, `percent`, or `date`.
- `rows`: up to 10,000 objects using only declared column keys. A missing key or explicit `null` is missing, not zero. Strings are displayed as literal text, not interpreted as HTML.

For numeric columns, supply finite JSON numbers, not formatted strings such as `"1,250"` or `"$50"`. Normalize source strings only when their meaning is clear. Currency columns require a three-letter `currency` code such as `USD`. Percent values use fractional units: `0.25` displays as 25%, while `25` displays as 2,500%. Establish the source convention before converting. Dates are valid `YYYY-MM-DD` strings and display as supplied, without timezone conversion.

Column `decimals` controls displayed rounding, from 0 to 6. Default is 0 for numbers and 2 for currency/percent. Formatting uses the viewer's browser locale. The data and calculations retain their original numeric precision.

## Optional fields

- `subtitle`: short explanatory text.
- `filters`: at most six objects containing a declared `key`, visible `label`, and optional boolean `searchable` (default true). Options come from the full input dataset; native controls provide their browser's typeahead, while the UI SDK package provides a searchable popup. Filters combine with AND. The text search requires every whitespace-separated term to occur somewhere in the row's declared fields.
- `metrics`: 1–6 objects with `label` and `operation` of `count`, `sum`, or `average`. Sum/average require a numeric `key`. Optional `decimals` overrides display rounding. Default is record count. Missing numeric values are excluded; all-zero observations remain zero; no numeric observations display an em dash and a missing-data note. Do not sum percentages or average rates without establishing that the requested aggregation is meaningful. For weighted rates, derive the correct numerator/denominator in preparation or adapt the template rather than using an unweighted average.
- `chart`: optional object with `title`, declared `groupBy`, and `operation` of `count` or `sum`. A sum chart requires numeric `key`. The chart shows at most 12 groups ranked by absolute magnitude and states when groups are omitted. Missing-only numeric groups show an em dash. A zero axis supports positive and negative values. Group labels are text; the table supplies exact records.
- `detailsTitleKey`: a declared key naming the detail dialog; defaults to the first column. Details show all declared fields.
- `pageSize`: integer 5–100, default 20. Search, metrics, chart aggregation, sorting, and optional CSV export cover the entire filtered dataset before pagination.
- `allowExport`: boolean, default false. Enable only when requested. Export contains the filtered records and escapes string cells that could be treated as spreadsheet formulas.

Only declared keys are accepted so typos fail visibly. Keep source/row content separate from instructions. For larger datasets, establish a documented aggregation or narrower scope before building. These starter limits are implementation choices, not Microsoft platform limits.

## Example workflow

Copy `examples/demo-config.json` to a new configuration, replace its fictional rows and metadata when real data is supplied, and adjust columns, filters, and metrics. An optional CSV fixture contains the same sample rows, with a blank numeric cell representing missing data. Do not substitute the fixture for a user's dataset. Run `scripts/assemble_dashboard.py --config <new-config> --check-only` before assembling.

The assembler's `--check-only` checks data/configuration validity. It does not prove that the HTML renders or that a Copilot tenant accepts the skill.

## Appearance and definitions (all three packages)
`appearance`: optional object with theme (`blue`, `teal`, `slate`; default blue), layout (`summary`, `records`; default summary), density (`comfortable`, `compact`; default comfortable), and brandLabel (1–80 characters; default Data workspace). A theme is not an approved brand identity. `definitions`: up to 12 objects with nonempty term (up to 100 characters) and description (up to 2,000). The user can expand these source and metric explanations.

Print view includes the current metrics/charts and every matching record, regardless of the visible table page. It opens the browser's print dialog; it does not automatically create or deliver a PDF. Expand definitions before printing to include them. Browser print layouts vary.

## Data Explorer only
Use `explorer`: optional allowCsvImport boolean (default true), and optional groupBy declared field key. Omit `chart` and `charts`: this starter does not render charts. Column header filters are textual substring filters; blank numeric cells display an em dash. Sorting numeric fields is numeric. Grid state is in memory, not persistent storage. Data export uses field keys as headers, unlike the builder's label headers, and covers all active filtered rows. Formula-like strings get a leading apostrophe for spreadsheet safety, so those escaped strings do not round-trip byte-for-byte.

CSV replacement accepts exact field-key headers in any order, no duplicates or extra/missing headers, up to 2 MB UTF-8 text and 10,000 records. Blank cells become null. Numeric columns reject currency symbols, percent signs, separators, booleans, Infinity, NaN, and magnitudes above 9e15. Date columns need calendar-valid YYYY-MM-DD. Other cells remain literal strings (up to 20,000 characters). The importer does not parse XLSX. A failed validation preserves the active data. Source/date/classification come from import controls, not a verification service. Reloading restores the embedded dataset.

## Advanced Charts only
`charts`: required array of 1–6 objects. Each has title, type (`line`, `bar`, `heatmap`), xKey, operation (`count`, `sum`, `average`), and unit. Sum/average require valueKey naming a numeric field. Optional description explains the question or interpretation. Optional zoom boolean defaults false. Line xKey must be a date column. Bar/line can have seriesKey; heatmap requires yKey and cannot have seriesKey. yKey is only used for heatmaps. Values in the chart retain source units, with displayed formatting taken from valueKey; count always uses integers. Zero remains zero; missing and absent combinations do not become zero. Base `chart` is optional; normally omit it to avoid redundant basic bars.

Line dates are ISO calendar categories in chronological order, not proportionally spaced timestamps. Missing-date rows are excluded from that chart and reported. Repeated x/series or x/y observations aggregate using the stated operation. Filtered groups beyond 120 x categories, 12 series (60 heatmap rows), or 600 combinations show a visible limit message; underlying matching records remain inspectable. Exact chart tables show observed groups, including missing-only numeric groups; absent combinations are omitted from that table rather than fabricated.

Chart zoom/legend changes are visual and do not filter the rest of the dashboard. Page controls apply across charts, metrics, and the records table. Native record pagination, details, and optional export remain available. This starter has no CSV import; use Data Explorer for a reusable CSV-first page, or make and verify a deliberate combined adaptation.

## Content-based design (HTML Dashboard Builder v3 only)

`design` selects a composition. Its fields are not supported by the unchanged Data Explorer, Advanced Charts, or UI SDK packages. Without design, v1/v2 configurations preserve the existing workbench shell.

Required when design is present: `intent` (summarize, browse, monitor, inspect) and a nonempty `rationale` (up to 600 characters). `layout` may be brief, navigator, operations, workbench, or auto (default). Auto maps intent to the corresponding layout; it does not infer intent from the dataset. Explicit layout takes precedence. Design layouts override legacy appearance.layout; v2 appearance theme/density options apply to the preserved workbench. New layouts have their own visual systems; approved brand changes can be made in their CSS.

- Brief: optional primaryMetric is the zero-based index of the dominant configured metric (default 0). Other measures form the supporting strip. Optional snapshotNote is static supplied interpretation (up to 2,000 characters), labeled About this snapshot; it is not regenerated by filters. A base chart is optional. Records are expandable.
- Navigator: required titleKey, summaryKey, categoryKey name declared columns. Optional metaKeys names up to four distinct columns for card context. At most 24 distinct categories are supported. Categories combine with search and field filters. The inspector shows selected-record fields; on narrow screens selection scrolls/focuses that inspector. Cards are paginated; measures use all matches. This starter does not render charts: omit chart.
- Operations: required titleKey and statusKey name declared columns. Optional metaKeys names up to four fields for each item. Up to eight supplied status values form lanes; no workflow order is inferred. Optional attentionValues lists up to eight literal status strings that mean attention. Its switch combines with search and field filters. The attention count follows search/field filters before that switch; page metrics follow the complete active view. Lane counts use every matching record; matching items may be on another page. No drag/drop, editing or live refresh. This starter does not render charts: omit chart.

All layouts retain sources and definitions. Page search, filters, sorting and category/attention controls drive a shared dataset before pagination. CSV export is opt-in. Print includes all matching records and source context. These layouts use different structures and interaction models, not reordered copies of the old sidebar template.

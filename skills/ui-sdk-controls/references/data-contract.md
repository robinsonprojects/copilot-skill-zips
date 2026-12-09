# Dashboard configuration, version 1.0.0

The two dashboard packages accept the same JSON structure. No field contains executable code. Keep the package's assembler, assets, and template together; run the assembler using the actual uploaded path. It validates inputs before writing the HTML file.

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

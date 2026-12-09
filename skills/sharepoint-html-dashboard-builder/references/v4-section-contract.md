# Section-based report contract v4

The SharePoint edition preserves this schema. See [SharePoint Site Pages profile](sharepoint-profile.md) for the behavior of navigation, source links, downloads, and size limits in this package.

The assembler recognizes the new format by the presence of `sections`. Configurations without it use the legacy v1–v3 path. Do not mix old top-level `columns`, `rows`, `metrics`, `chart` or `design` keys into a new sectioned report. Unknown fields fail visibly rather than being discarded.

## Report fields
- `title`: nonempty text; `subtitle`: optional text.
- `sampleData`: explicit boolean. Keep true for fabricated demonstrations; changing a flag cannot make fictional records real.
- `sources`: nonempty list of objects with `label`, optional `asOf`, `notes`, and an optional http(s) `url`. These are supplied descriptions, not authenticated provenance. URLs are links, not fetched runtime dependencies.
- `presentation`: optional `palette` (electric/ocean/berry), `navigation` (sticky/inline/none), `width` (wide/editorial), and `brandLabel`. These provide starting visual systems; a custom design may adapt their CSS tokens/composition. They are not organizational brand approval.
- `datasets`: optional object mapping names to `{columns, rows}`. Names and IDs begin with a letter and use letters, digits, underscores or hyphens.
- `filters`: optional list of `{id, dataset, key, label}`. IDs are unique. A filter affects only the named dataset and every section bound to it. No implicit cross-dataset joins or filtering occur.
- `sections`: nonempty ordered list of section objects. Order is reading order. The contents navigation lists top-level sections; the page grows naturally with content.

## Datasets and meaning
Each column has a unique safe `key`, nonempty `label`, optional `type` (text/number/currency/percent/date), and optional `decimals` (0–6). Currency needs an uppercase three-letter currency code. Percent values are fractions: 0.25 displays as 25%. Dates are valid YYYY-MM-DD strings and display without timezone conversion. Establish source conventions before converting.

Rows use declared keys only. Missing keys/null stay missing; zero stays zero. Numeric columns accept finite JSON numbers, not booleans or formatted strings; magnitudes above 9e15 are rejected to avoid unreliable JavaScript numeric interpretation. Other cells are finite scalar values or null. Display text is literal, not raw HTML. No fixed 24-column/10,000-row cap is imposed by this format; actual memory and browser responsiveness still constrain practical inputs.

## Shared section fields
Every section needs a unique `id`, supported `type`, and nonempty `title`. Optional `intro` and `sourceNote` are full text. Optional `tone` is plain/soft/accent/dark; `width` is full/half. Half sections become full width on narrower screens. Logical section/panel IDs must be globally unique. DOM section anchors are `#section-<id>`; generated controls/panels use their own prefixes.

Text is not shortened by a fixed character limit, line clamp or fixed-height text box. Use multiple readable paragraphs instead of a single wall of text, without deleting substance.

| Type | Fields and behavior |
|---|---|
| prose | `paragraphs`: ordered list of full strings. Rendered as paragraphs, not Markdown/raw HTML. |
| callout | `body`: full string. |
| list | `items`: list of strings; optional `ordered` boolean. |
| metrics | `dataset`, nonempty `items` of `{label, operation, key?, decimals?}`. Operation count/sum/average; sum/average require a numeric key. No six-metric cap. Missing numeric observations are excluded; all-missing values display an em dash. |
| chart | `dataset`, `groupBy`, `operation`, `unit`; optional numeric `key` for sum/average; `chartType` bar (default) or line. Repeat chart sections as needed. Line grouping must use a date field. Optional positive `maxGroups` explicitly limits the graphic, with a visible count and all observed groups retained in the exact-value table. Without it all groups appear. |
| table | `dataset`; optional selected `columns` (declared field keys), positive `pageSize` (default 20), and `allowExport` boolean (default false). Local search, sorting, Previous/Next and Show all matching rows preserve the dataset. Export covers all locally matching records and escapes formula-like text. |
| accordion | Nonempty `items` of `{title, paragraphs}`. Supporting details may be expanded. Print preparation opens them, then restores the screen state. |
| tabs | Nonempty `panels` of `{id, label, sections}`. Child sections can be any type except another tabs section. Arrow keys/Home/End move between tabs; deep links reveal a containing panel. All panels are visible for print. |

## Charts, tables and scope
Charts aggregate observed groups using count/sum/average. Do not sum percentages or average rates unless that meaning is justified. Absence is not zero. Line charts exclude missing-date records and disclose the count; they use categorical date spacing rather than proportional time. A missing numeric group creates a gap. Exact values include record/observation counts. Explicitly limited bars select largest absolute magnitudes; explicitly limited lines show the most recent dates. Their exact tables retain all observed groups.

Dataset filters update bound metrics, charts and tables. A table's own search/sorting affects only that table; its visible count explains this. Pagination does not filter other sections or reduce aggregate inputs. An explicit selected-column list is a display choice; it does not delete original row fields from the configuration. Do not omit important fields without a reason.

Print preparation uses all locally matching table rows, all tab panels and expanded supporting accordions. The interactive screen state is restored afterward. Browser/printer layouts vary; preparation is not a promise about every print setting.

## Capacity and custom extensions
There is no fixed report section count, narrative character quota, metric count or one-page rule in the new format. This is not unlimited compute/storage: finite payload size, memory, browser rendering and Copilot execution/output constraints still matter. Surface actual failures; never silently truncate. Organize or split content only when needed and explain what is retained where.

Use `examples/sectioned-report.json` for a complete demonstration. For unsupported charts, rich text, diagrams, media or combined CSV/grid/SDK behavior, make a scoped custom adaptation with available assets and verification. Do not invent unsupported JSON keys. The sibling skills' contracts and limits remain unchanged.

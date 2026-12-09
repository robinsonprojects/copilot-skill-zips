# Creation input contract

Pass UTF-8 JSON to `scripts/word_design.py create`. See [tool-loan-report.json](../examples/tool-loan-report.json) for a complete example. The top-level object uses the following fields.

| Field | Meaning |
| --- | --- |
| `title` | Required, nonempty text. Adds a native Title paragraph and a document title property. |
| `subtitle` | Optional text or runs. Use for an essential audience, period, or purpose. |
| `profile` | `brief`, `report` (default), or `procedure`. Sets small changes in heading colors and sizes. Arrange the requested content in reading order yourself. |
| `language` | Proofing language and document language property. Defaults to `en-US`. |
| `author` | Optional name or group supplied for document metadata. Omission leaves author metadata blank. |
| `page` | Optional `size` (`letter` or `a4`), `orientation` (`portrait` or `landscape`), `margin_in` (0.55–1.5), and `numbers` (true or false). Defaults to US Letter portrait, one-inch margins, and a PAGE field. |
| `blocks` | Required nonempty array of ordered body blocks. |

Each block has a `type` and the matching fields.

| `type` | Fields and behavior |
| --- | --- |
| `heading` | `text` as text or runs. Optional `level` from 1 to 9. Start at 1 and descend one level at a time. End the document with content. |
| `paragraph` | `text` as text or runs. Use distinct blocks for distinct paragraphs. |
| `list` | `items` as a nonempty array of text values or runs. `numbered` is optional and defaults to false. A numbered list block starts at 1. Lists are native and single-level. |
| `table` | `headers` has 2 to 10 distinct labels. `rows` is a nonempty array with an entry for each column in each row. Values can be text, numbers, runs, explicit empty strings, or null. `caption` is optional text or runs. `widths` is an optional array of positive relative weights assigned to each column. `numeric_columns` is an optional array of 1-based columns to right-align. The first row repeats when a table spans a page and the renderer supports it. |
| `page_break` | No other fields. Use for deliberate major boundaries. It cannot be the first or last block, follow a heading, or immediately follow another page break. |

A text value can be a single string or an array of run objects when the field supports runs. Each object has a nonempty `text` and may have Boolean `bold`, Boolean `italic`, or a `link` using HTTP, HTTPS, or mailto. Supply spaces where needed at run boundaries. The script adds link relationships without fetching the destination. Use numbers for straightforward figures, and text for precision and formatting the reader needs to preserve. An explicitly empty cell stays empty.

The builder emits native Word paragraphs, numbering, a table grid with repeating headers, hyperlink relationships, and an optional page field. The layout model is one document-wide page setup. Use an authorized Word authoring tool for a supplied template, mixed page sections, editable charts, embedded visuals, existing comment or revision workflows, forms, footnotes, tracked changes for repairs, or other features outside the config. Preserve that file's native objects and authored structure.

# Slide JSON contract v1

UTF-8 JSON object: `version: 1`, `title`, `status`, `slides`; optional `subtitle`, `audience`, `sources` (array of nonempty text references). Use `sources: []` when none apply. Required text must be nonempty. Unknown object fields are rejected to expose misspellings. Strings are plain text, never executable HTML.

Every slide requires unique `id`, `type`, `title`. Optional common fields: `kicker`, `body`, `hint`, `notes`. Notes are visible via a disclosure and in print, not private presenter-only content. Use meaningful descriptions for a screen-reader user. No file paths, markup, fonts or external links are interpreted as code.

| Type | Additional fields | Behavior |
|---|---|---|
| summary / comparison | `items`: nonempty array of `{title, body, label?, value?}`; all text | Independent expandable cards; print expands every card. Comparison does not compute a recommendation. |
| timeline / process | Same `items` contract; `label` may hold the source date or step label | Select a step to show detail. Array order is authoritative; timeline dates are not parsed or automatically reordered. Print includes every step. |
| dashboard | `rows`: nonempty array of `{label, group, value}`; optional `group_label`, `value_label`, `unit` | Nonnegative finite numeric values, group selector, horizontal bars, sum and exact-value table. Filter controls all chart/table/total rows together. Initial filter is all groups. Print includes all groups. |
| quiz | `question`, `options` (2+ strings), `correct` (zero-based integer), `explanation` | Single question with immediate feedback. No scoring service or response collection. The answer is readable in source. |
| scenario | `model`: `{label,min,max,step,initial,baseline,factor,unit,assumptions}` | One linear illustrative model: output = baseline + input × factor. Numeric fields must be finite, min < max, step > 0, initial in range. Clearly label assumptions. No forecast or causal claim is implied. |

Dashboard aggregation is authored before rendering. Units must be comparable. Use separate slides for incompatible measures. Missing values must be resolved or disclosed before building; null, NaN and negative bar values are rejected. A zero remains zero. Native bar lengths are relative within the selected group, so don't describe them as a fixed-axis cross-filter comparison. The total is a sum of displayed values; don't use it for nonadditive rates without changing the renderer.

The starter intentionally supports a finite set of patterns. Its strict schema is not a claim that Microsoft's product has this schema or shares this code. Extend the renderer and validator together for other interactions. No arbitrary custom JavaScript is accepted in the JSON.

Example build: `python3 scripts/build_slides.py --config examples/interactive-story.json --output /actual/path/story.html`.

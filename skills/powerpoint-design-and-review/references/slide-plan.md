# Editable PowerPoint Plan Format

Supply a local UTF-8 JSON object. The [fictional service pilot](../examples/service-pilot-deck.json) shows a complete plan. The builder produces a 16:9 PowerPoint file with editable titles, text and shapes, native charts with embedded data, native tables and speaker notes. Image slides use an editable picture object with the supplied bitmap. Use the native authoring environment when a supplied PowerPoint template or master must be preserved.

## Deck and common slide fields

| Field | Type | Use |
| --- | --- | --- |
| `title` | String, optional at deck level | File metadata. Defaults to the first slide title. |
| `profile` | String, optional | `general` or `live-training`. The profile selects the audit thresholds. |
| `font` | String, optional | Defaults to Arial. Choose a font installed on the authoring and viewing clients. |
| `palette` | Object, optional | Override `ink`, `muted`, `accent`, `paper`, `surface`, `rule`, `dark`, `white` with six-digit RGB values. Preserve usable contrast. |
| `slides` | Array | Ordered plan with 1–80 slides. |

Each slide requires `layout` and `title`. Every slide can include `notes` for editable speaker notes and `footer` for one visible line of source or interpretation context. Newlines in a string become visible soft line breaks. Use explicit units and denominators and inspect the saved file at presentation size.

| Layout | Required content | Additional content |
| --- | --- | --- |
| `title`, `section` | Common fields | `subtitle` |
| `text` | `items` of 1–5 strings | `intro` as a separate large text line |
| `columns` | `columns` with 2–3 objects. Each has `heading` and `items` of 1–4 strings. | Common fields |
| `metrics` | `metrics` with 2–4 objects. Each has `label` and display `value` strings. | Each may have a `detail` string. |
| `process` | `steps` with 2–4 objects. Each has `heading` and `body`. | Optional `takeaway` and `feedback`. |
| `prompt-comparison` | `example` with a `weak` string and 2–4 improved `parts`. Each part has `label` and `text`. | Optional `takeaway`. |
| `chart` | `chart` object, below | Common fields |
| `table` | `table` object, below | Common fields |
| `image` | `image` with local relative `path`, `alt` and explanatory `body`. | Common fields |

## Training exhibits

Use the [training layout sample](../examples/training-layouts.json) to see both native teaching exhibits. The prompt comparison uses editable text for the weak prompt, labels, and improved fragments. Keep each fragment short enough to read from the audience's seat. The optional process feedback object contains `from` and `to` 1-based step numbers and a short `label`. It draws an editable arrow pointing back from a later step. Use an omitted feedback field for a straight sequence. Write a concise slide heading before reducing its size.

## Chart plan

```json
{
  "layout": "chart",
  "title": "The median fell each month",
  "chart": {
    "type": "column",
    "title": "Median intake time",
    "units": "minutes",
    "categories": ["April", "May", "June"],
    "series": [{"name": "Intake time", "values": [18, 14, 11]}],
    "number_format": "0",
    "alt": "Three columns show median intake time falling from 18 minutes in April to 14 in May and 11 in June."
  }
}
```

Use `bar`, `column` or `line`. Supply 2–12 category labels and 1–4 named series. Each value array must use the same order and count as the labels and requires finite numbers. For percent values, use decimals consistent with the format, such as 0.25 with `"number_format": "0%"`. The plan supports complete value series. Use the host's native chart authoring for faithful gaps or advanced charts. Review axis and legend rendering for longer labels or multiple series.

## Table and image plans

A table object has `headers` with 2–6 strings and `rows` with 1–8 arrays of equal length. Cell values can be strings or numbers. Express units and precision through headers and display strings. Optional `widths` assigns positive relative widths to the columns, one weight per column. Optional `alt` describes the table's purpose. Long text may need a wider column, taller rows or a continuation slide.

An image object refers to a PNG or JPEG relative to the plan file and physically inside its directory. Use approved source artwork or screenshots and add needed credit in the footer or notes. The picture fits the region at its original aspect ratio. Add accurate `alt` text and a short, editable `body` beside it.

Use the audit and render to revise the plan or editable layout if a container does not fit. Use a supported native editor for richer charts, custom branded layouts and layout changes outside the schema.

# Read-only formatting guide

| Surface | Root schema | Suitable defaults |
| --- | --- | --- |
| Column | `https://developer.microsoft.com/json-schemas/sp/v2/column-formatting.schema.json` | `elmType`, `txtContent`, display-only `attributes` and `style`, optional `children`. |
| List/Compact List view | `https://developer.microsoft.com/json-schemas/sp/v2/row-formatting.schema.json` | `additionalRowClass` for emphasis with existing columns kept. Use `rowFormatter` only for a deliberate complete custom row. It overrides `additionalRowClass`. |

- The manifest maps each exact internal name to a type and gives the exact names included in the target view. For the checker, use `text`, `choice`, `number`, `date`, `boolean`, `person`, or `lookup` for supported single values. Keep a separate display-name map in the user-facing answer. Exact internal names can differ from display names, especially after a rename.
- In a column formatter, `@currentField` is the target value. In a custom row it resolves to `Title`; use explicit `[$InternalName]` in views for clear provenance. Any cross-column expression must use an internal name visible in the same view. A single-person field uses `.title` for its display name and a single lookup uses `.lookupValue` for its text. A multi-value field or different layout needs its own manual design and is outside this helper's constrained subset.
- Treat dates and numbers as typed values in rules. For an overdue flag based on an actual date/time compare against `@now`, after handling the blank. In this dialect, a practical blank date check is `Number([$TargetDate])==0`. Confirm date-only behavior and time zone at the intended boundary. Compare confirmed choice labels exactly. Use a neutral value for unknown statuses. Avoid obscuring data, false success colors, and icon-only meaning.
- Supply normal, blank, unexpected, matching, overlapping and nonmatching rows, along with a readable expected result for each. For date logic also test earlier, equal, and later than the comparison timestamp. Verify the default visible columns are still there after preview.
- Copy the current formatting JSON before experimenting. For a column, open **Column settings → Format this column → Advanced mode**. For a view, open **Format current view**, pick **List**, then **Advanced mode**. Paste in the matching pane of a test location. Preview before saving. If necessary, restore the copied JSON or clear the formatting. This changes rendering and does not serve as permissions or workflow logic.

## Static checker scope

The helper is an offline guard for a deliberately small subset of SharePoint Online formatting. It checks JSON parsing and duplicate keys, correct root schema, column or list view shape, display-only element and style names, absence of action/resource constructs, and whether referenced internal names exist in the view. It does not run the SharePoint expression engine or assert full schema validation. Use the built-in pane to preview. The versioned schema URL is metadata in the JSON; the helper makes no network requests.

## Microsoft references

- [Use column formatting](https://learn.microsoft.com/en-us/sharepoint/dev/declarative-customization/column-formatting)
- [Format list views](https://learn.microsoft.com/en-us/sharepoint/dev/declarative-customization/view-list-formatting)
- [Formatting syntax and field references](https://learn.microsoft.com/en-us/sharepoint/dev/declarative-customization/formatting-syntax-reference)

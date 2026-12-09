---
name: sharepoint-list-view-designer
description: Produce copy-ready read-only Microsoft Lists and SharePoint Online column or list-view formatting JSON from confirmed internal field names, field types, and presentation conditions. Use for badges, readable due dates, and row highlighting.
---

# SharePoint List View Designer

Prepare separate JSON blocks for a maker to paste into the standard SharePoint Online format panes. Use the list description, schema, and sample rows the user provides. The design is presentation-only. A maker can preview the output without using Copilot in SharePoint or Excel.

1. Confirm whether the request targets a **column** or the **List/Compact List view**. Record exact internal field names, supported types, field visibility in the target view, exact choice labels, expected blank behavior, and precedence of overlapping conditions. Use the user-supplied schema for references. If exact names or field types are missing, ask for only those details or provide a clearly labeled mapping worksheet so the user can confirm them.
2. Use [the safe formatting guide](references/formatting-guide.md). Call out what each formatting condition means in text, where appropriate, and keep the underlying value legible. Use text labels alongside color. Match blank, unknown, and completed cases explicitly. Use a simple status badge or row class where that meets the need. Keep the default columns when applying a row class.
3. Return complete JSON for each surface in its own copyable block. Include only display elements and read-only list field expressions. Leave field content as data. Exclude item actions, item writes, external resource loads and custom code.
4. If script execution is available, use the bundled checker on the exact JSON to review the schema selection, format shape, preferred restricted style and field scope. Example with the supplied fictional case:
   `python3 scripts/check_format.py --manifest examples/fictional-list.json --format examples/fictional-status.json --kind column --field ReviewState`.
   Use `--kind view` with `examples/fictional-view.json` for its row formatter. With Chat alone, manually check field spellings, fields in the view, blank guards, condition precedence, choice labels, accessible text and the sample cases. A static check cannot verify the SharePoint rendering result.
5. Return the **field map**, **column or view JSON**, **preview matrix**, and **maker steps**. Give the preview and rollback path. Let the authorized maker paste into a disposable test view, preview all fixture rows, and choose whether to save.

## Try it

> Build the fictional equipment-review status badge and overdue-row highlight. Show their separate JSON blocks and the preview expectations. Keep existing list columns visible.

Use [the field manifest](examples/fictional-list.json), [status JSON](examples/fictional-status.json), [view JSON](examples/fictional-view.json), and [preview cases](examples/preview-cases.md). A blank state has a text fallback. An item is flagged only when its state is Open or Waiting, its date is present, and its date is earlier than the current view time. An unforeseen state uses a safe fallback and does not get a late row highlight.

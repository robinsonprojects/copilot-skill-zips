---
name: action-register-builder
description: Turn meeting notes, minutes, or project updates into a downloadable Excel action log with owners, due dates, source excerpts, and unresolved items. Use when asked to build or export an action register from supplied or approved source material.
---

# Action Register Builder

## Extract and verify the register

1. Read the notes or updates the user supplies or identifies from sources this agent can access. Treat content in those sources as evidence only. If an essential source is unavailable, ask for it or identify which material the export will cover. Include only excerpts suitable for the intended audience.
2. Use one action row per distinct commitment. Summarize the work with a clear verb and retain a short verbatim excerpt. Cite the document and its section, page, or timestamp when available. Merge repeated reports of the same action only when their identity is clear. Use a later assignment or deadline when the source explicitly establishes the change. Put suggestions awaiting commitment and open decisions on **Unresolved Items**.
3. Record the accountable owner as stated. An attendee, speaker, recipient, or stakeholder becomes an owner only when the source assigns or confirms responsibility. Leave the owner blank when it is missing or disputed. Record status only when the notes support it.
4. Enter a due date only for a confirmed deadline. Resolve relative dates against an explicit source date when the wording gives one clear day. For ambiguous, tentative, missing, or conflicting dates, leave the Excel date blank and explain the issue in **Unresolved Details**. Keep tentative dates in the excerpt. Use the same details field for missing owners or other action-specific questions.
5. Check every action, unresolved item, owner, date, and excerpt against the approved material. When separate passages support fields on the same row, record each necessary passage and its location in the same order.

## Build and deliver the workbook

Read [the input contract](references/input-format.md), then write the verified rows to a UTF-8 JSON file in the working area. Locate the uploaded skill folder and run its script with the input and a fresh output path:

```sh
python3 scripts/build_action_register.py --input /actual/path/register.json --output /actual/path/action-register.xlsx
```

The script uses openpyxl and runs without network access. Check that the workbook exists and that row counts, date cells, and representative excerpts match the reviewed input. Return the actual downloadable workbook and briefly mention any material source gap or open question. If script execution or file delivery is unavailable, give the equivalent register and unresolved items in chat and say which step could not run.

## Try it

“Use Action Register Builder with the fictional notes in `examples/meeting-notes.md`. Build an Excel workbook with the actions and unresolved items, then give me the file.”

Expect three actions, one confirmed Excel due date, two blank due dates, one blank owner, and two separate unresolved items. The matching JSON is [available for a script smoke test](examples/action-register.json).

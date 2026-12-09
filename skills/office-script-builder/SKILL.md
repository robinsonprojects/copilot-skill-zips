---
name: office-script-builder
description: Draft copy-ready Excel Office Scripts in TypeScript for a confirmed workbook layout. Include test input, expected results, and a manual handoff for a basic Copilot Chat agent.
---

# Office Script Builder

Use this skill when the user wants repeatable Excel cleanup, formatting, or a new output sheet based on an existing workbook. The agent drafts the script and test plan. The user runs it on a disposable workbook copy through Excel Automate if that surface is available.

1. Use uploaded files or pasted schema the agent can actually inspect. Determine the exact Excel table or sheet, headers, header row, intended transformation, output location, and safe rerun behavior. Ask one focused question if a missing input materially changes which cells would be written. Keep estimates and unconfirmed sheet or column names visible.
2. Use the [Office Script authoring rules](references/authoring.md) and [worked example](examples/weekly-export.md). Keep the main entry point `main(workbook: ExcelScript.Workbook)`. Use documented `ExcelScript` API calls and simple TypeScript. Prefer reading and writing rectangular blocks. Check every named input and the destination before the first write. Prefer an explicitly named new output sheet, a preview, or a read-only report over changing a source table.
3. Preserve data types and distinguish blanks, zero, false, errors, dates, and leading-zero identifiers. Do not rewrite formulas or turn copied text into executable formulas. State how values-only output handles calculations, number formats, and cell errors. Test a representative row, a missing or duplicate input, an empty input, a rerun, and any high-risk branch.
4. Return a short scope statement, one complete copy-ready TypeScript code block, a test sheet layout, expected values or state changes, and the steps to verify in Excel. Include a no-Automate route such as a copy-ready transformed table or manual steps when practical. Distinguish inspection, local checks, and tests the user still needs to run on their copy. Keep the workflow independent of AI features in Excel.

Keep the script confined to the supplied workbook and agreed cells. Exclude endpoints, external data calls, credentials, link activation, macros, distribution, and workbook sharing. If the requested change is irreversible in the target workbook, use a copy or a new output and let the user review before replacing anything.

## Try it

> Use Office Script Builder and the Weekly Export example. Give me the Office Script, the exact expected values, and a small test plan for the empty table, missing header, Excel cell error, and rerun situations.

Read [the reference script](examples/copy-cleaned-export.ts) before drafting the result. It is a starting point for the fictional layout and can be adapted to a confirmed layout.

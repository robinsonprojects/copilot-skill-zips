# Office Script authoring rules

| Concern | Design choice |
| --- | --- |
| Source identification | Prefer a named Excel table and approved column labels. A selected range or active sheet is appropriate only when the user explicitly wants that behavior. |
| Destination | Write a new worksheet only after validating the input. Refuse to overwrite an existing destination by default. Name the write location and preserve the original workbook data. |
| Error handling | Give a human-readable error with the affected table, header, or row. Validate before creating or writing an output. If Excel reports an error after creating the new sheet, inspect that sheet before rerunning. |
| Excel types | Keep IDs as text. For dates and numeric IDs displayed with leading zeroes, specify the destination cell format and verify it on an example. Keep zero, false, blanks, and error cells distinct. State whether you are copying underlying values or displayed text. |
| Copied text | Excel can interpret strings beginning with formula prefixes as formulas. Use an explicit literal-write strategy for such data and verify both display and formula state in Excel. Never evaluate source text as code. |
| Performance | Read values in a block, transform outside the API calls, then write once per destination block. Use a bounded sample before targeting large exports. |
| Verification | Give a small source grid and expected output, exact destination, unchanged source check, and rerun result. Test formula-like text through its displayed value and formula bar. |

Script generation happens in Copilot Chat. Test in a disposable Excel copy via **Automate → New Script** when your account and organization expose Office Scripts. If Automate is unavailable, use the copy-ready result or manual workbook steps. A TypeScript syntax or API-double test does not verify Excel semantics in the tenant.

- [Office Scripts fundamentals](https://learn.microsoft.com/en-us/office/dev/scripts/develop/scripting-fundamentals)
- [ExcelScript table API](https://learn.microsoft.com/en-us/javascript/api/office-scripts/excelscript/excelscript.table)
- [ExcelScript range API](https://learn.microsoft.com/en-us/javascript/api/office-scripts/excelscript/excelscript.range)
- [Office Scripts requirements and platform limits](https://learn.microsoft.com/en-us/office/dev/scripts/testing/platform-limits)

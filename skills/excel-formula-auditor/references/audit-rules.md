# Formula audit rules and result contract

## Set the range

Use one XLSX and one or more expressly selected, nonoverlapping single-column ranges such as `Capacity!D2:D10` and `Capacity!E2`. The local helper allows a total of 2,500 selected cells and requires an unencrypted .xlsx under 12 MiB (48 MiB expanded). A visible worksheet is required. Intentionally empty cells outside declared ranges do not enter the review.

## Classify findings

| Finding | Evidence required | Suggested check |
| --- | --- | --- |
| Broken reference | A tokenized formula contains the Excel ref error in a reference or error token. Literal text containing those letters is different. | Trace the intended reference and verify it after recalculation. |
| Cached Excel error | The saved workbook stores an Excel error value. This may reflect an older calculation. | Recalculate a copy in Excel to see whether it persists. |
| Formula pattern differs | The formula translated to the range anchor differs from a strict majority of at least three safely comparable formulas. | Check whether row logic is intentionally different. A translated majority formula is a candidate rather than a verified business rule. |
| Hard-coded value or blank | A selected calculated cell contains literal data or is empty. | Check for approved exceptions and compare any replacement against expected values. |
| Direct divisor is zero or blank | The parser recognizes direct division by zero or an unguarded direct-cell division where the saved operand is blank or zero. Guard detection is conservative and does not analyze all branches. | Verify normal, zero, and blank denominator cases in Excel. |
| Formula format needs review | The formula could not safely be translated or the construct is unsupported. | Inspect it in Excel, including dynamic arrays or special formula types. |

## Deliver the review

Use this table for Chat results and the provided workbook for an editable file.

| Sheet | Range | Cell | Finding | Observed value or formula | Suggested formula | Review action |
| --- | --- | --- | --- | --- | --- | --- |

Include counts of audited cells and covered ranges. Distinguish evaluation against a saved cache from recalculation. The script reads workbook contents and does not recalculate, resolve external links, execute formulas, or edit the workbook. All observed and suggested formulas are literal text in the review workbook. If the workbook cannot be read, request exact formula text for the affected cells and keep the review provisional.

For direct division, a nearby IF, IFNA or SWITCH alone does not clear a denominator. The helper also recognizes a single operand wrapped in parentheses or unary signs, such as `B2/(C2)` or `B2/(-C2)`. It recognizes IFERROR around the operation and simple zero tests on the same divisor in the correct IF branch. Inspect indirect references, compound expressions and other conditional logic manually. JSON includes blank_or_uncached_results for formulas without a saved value. Test =IF(A2,1,0)+B2/(C2) with a zero C2 and no saved result alongside a guarded =IF(C2=0,"",B2/(C2)).

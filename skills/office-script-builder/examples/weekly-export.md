# Weekly Export fixture

Everything in this example is fictional. The Excel table name is `WeeklyExport`. Create it in a disposable workbook. Enter IDs as text. To enter the formula-like detail as a literal string on the source sheet, type an apostrophe before its first character.

| Request ID | Status | Detail |
| --- | --- | --- |
| ` 007 ` | ` open ` | short note |
| `012` | `CLOSED` | `=SUM(A1:A2)` |
| two spaces | blank | unknown owner |

## Transformation

Create a new sheet called `Cleaned Export`. Copy exactly the three named columns in the order shown. Trim the ID strings and canonicalize Open and Closed case-insensitively. Trim other status strings and preserve their wording. Keep blank IDs and statuses. Preserve the detail as literal text. Copy values only and leave the source table intact.

| Request ID | Status | Detail |
| --- | --- | --- |
| `007` | Open | short note |
| `012` | Closed | displayed as literal `=SUM(A1:A2)` |
| blank | blank | unknown owner |

Expected written row count is three. The results are values only. The leading zeroes and literal detail must survive. Inspect the formula bar to confirm that the detail does not execute as a formula. Running again should halt because the destination exists. An empty source table should produce headers only. Removing or renaming the Request ID header, or putting a real Excel error in any selected source cell, should stop before creating the output.

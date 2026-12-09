# Fictional Capacity acceptance checks

Build the workbook from `make_sample.py`. The reviewer declares `Capacity!D2:D10` and `Capacity!E2` as calculated cells.

- D2–D5 and D10 define the recurring completion-rate formula. D6 uses direct division, has a saved division error and a zero divisor, and differs from the majority pattern. Suggest the same guarded pattern translated to row 6.
- D7 is an override at 0.75 and D8 is blank. Keep both pending human confirmation.
- D9 contains a broken reference and saved error. E2 merely uses the text string "#REF!" in a lookup expression and should have no broken-reference finding.
- Test a copied D6 repair using target 10, target 0, and a blank target. The identified majority formula returns 80% for Completed 8 and Target 10 and a blank for zero or an empty target.
- Reject the hidden sheet, a two-column range, or overwriting an existing report. Verify suggested formulas are stored as text in the report.

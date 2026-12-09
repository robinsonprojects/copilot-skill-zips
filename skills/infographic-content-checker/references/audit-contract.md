# Infographic audit contract

Start with the draft image, the intended audience, approved facts, and the exact source version. Take file or section locators from inspected evidence. Your output is a review of the supplied design, with no presumption that the creator has accepted the corrections.

| Field | What to provide |
| --- | --- |
| Severity | Critical when the issue materially reverses the intended conclusion or action; major when a factual error or misleading encoding changes meaning; minor for presentation and copy; unresolved when evidence or visuals are missing. |
| Proof locator | Physical location in the draft or the label the creator can find. |
| Observed | Literal text or described visual. Retain qualifiers, units, and aggregation. |
| Evidence | File and exact row, cell, figure, page, or section, plus derivation when applicable. |
| Finding | Match, value mismatch, scope mismatch, ambiguous, unsupported, unreadable, or presentation issue. |
| Fix and check | Exact replacement when grounded. Otherwise state the source or finding the creator needs to confirm. Include a test to run after edits. |

## Numeric comparison

Transcribe each number and context into one item with an `id`, graphic `locator`, `observed`, `expected`, and allowed `decimal_places`. Use decimal strings, including for whole numbers. Describe each `observed` and `expected` number with `value`, `unit`, `period`, `population`, and `denominator`. Use an explicit scope such as `none` for a count with no denominator. For an expected numeric entry, add an inspected `source` locator. Use `null` when either entry is unavailable. Use one normalized vocabulary if semantically equivalent labels need to compare.

The helper reports unresolved when a side is missing. It checks semantic context fields first, then compares the observed decimal to the expected decimal rounded to the declared number of places using round half up. It cannot find a missing claim, calculate from a chart image, judge the design, choose an authoritative source, or detect an incorrect transcription.

## Visual and wording review

- Check the reading path from title to takeaway, then supporting labels and any action.
- Inspect units and denominators at the point where the audience reads the result. Check legend-to-series mapping, bin sizes, axis breaks, and missing categories.
- Verify that numeric lengths or areas correspond to the scale. Read the caption, alt text, and a grayscale draft where available.
- Make text edits exact and localized. Keep proposals or inferred context distinct from sourced corrections.

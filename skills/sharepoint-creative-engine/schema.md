# Input contract

Use automation.json for an estimator, scenario.json for a practice exercise or priorities.json for an ordered poll. All rules and assumptions in these examples are fictional. Use the approved rules for the owner's own work. Use the bundled engine unchanged.

## Page and controls

For legacy pages use one UTF-8 object with title (80 characters), intro (180), style (studio, learning, fluent or minimal) and fields (1–12). Optional appearance supports only primary, a six-digit dark hex with 4.5:1 contrast against white. Plain single-line text only. For new layouts add design as defined in layout.md. Style is optional then. No scripts, arbitrary expressions or remote assets.

Each field requires id (unique, lowercase ASCII letter first then lowercase letters, digits or hyphens, max 32), label (120), step (40), kind and required (boolean). Consecutive identical step titles form one screen. Do not reuse a step title later. Optional hint (180) explains the task. Optional marker chooses what goes to Forms. Optional when is a two-element array of an earlier cards, multi, rating or scenario ID and one exact option, such as ["task","Writing updates"]. Multi means contains. Entire steps may be conditional. Omitted branches clear their answers. Only offer forward decisions.

- text accepts 160 characters. Use for short non-sensitive replies.
- slider requires integer min, max, initial and unit (20). Use 0–10000 inclusive, min below max. It is required. Its displayed default counts when continuing.
- cards, multi, scenario, rating and rank require choices, 2–6 unique strings up to 60 characters each. For multi and rank avoid spaced pipe and greater-than separators. Use cards for one, multi for several. Optional icons on cards or multi are one per choice from pen, grid, chat, inbox, play or team.
- scenario also needs feedback, one short line (180) per choice. Cards, scenario and rating can carry approved points as one integer 0–100 per choice. Rating displays numbers from 1 alongside labels. The label is sent.
- rank is required. Start with the listed order. Continue accepts that order. Multi sends selected labels in source order joined by spaced pipes. Rank sends the final order joined by spaced greater-than signs. Both map to a single Forms Text field each.

## Interpretation

Optional metric has label (70), op (sum or product), inputs (1–12 distinct IDs), factor (positive up to 1000), note (220, state assumptions and units) and optional marker. Use only unconditional required sliders or choices with points. Apply the operation first, multiply by factor then round to two decimals using browser arithmetic. Estimates and practice results only. Use 0.01 for a percentage expressed as 0 to 100 multiplied by two other inputs. Do not put unsupported formulas in notes to simulate calculation.

Optional advice has label (70), rules (1–12 in priority order), fallback and optional marker. Each rule has result (70), detail (220) and exactly one test. Use atLeast (nonnegative threshold on the rounded metric) or answer (same pair as when, with rank matching its top item). First match wins. Fallback has result and detail only. Only result goes to Forms, never the detail. Advice and metric can remain page-only by omitting their markers.

## Destination

Give 1–12 mapped outputs distinct TESTANSWER1 through TESTANSWER9999 markers, including selected derived values. Omit marker for a local-only item. Do not use confidential inputs even for local calculations. Disclose dependencies and select the minimum needed. Use an optional Forms Text question for each conditional or optional answer. Do not require an omitted branch. Map slider numbers without units, metric as a number, selected labels and advice title as text. Values remain editable. Keep integer and length restrictions compatible. Blank answers are omitted. A connected review needs at least one populated target.

Supply a complete HTTPS Pages/ResponsePage.aspx link from forms.cloud.microsoft, forms.office.com or forms.office365.com with id and one r-prefixed key per exact marker. Known routing hints may be removed. Unknown parameters or unrelated values block the connected build. Regenerate an unshortened link if needed. The reader uses a deliberate link in a new tab. No API calls or automatic submit. Keep encoded links under the 2,000-character kit limit. For long responses reduce scope with the owner or use native collection.

To migrate a v1 form.json, copy to a fresh experience.json, add a step to every field, preserve cards/text, styles, required flags, IDs, markers and supported appearance. Confirm mappings again. Do not overwrite the original.

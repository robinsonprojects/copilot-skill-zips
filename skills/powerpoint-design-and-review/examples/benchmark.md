# Fictional PowerPoint Benchmarks

Use these prompts after adding the skill to an agent or during script smoke testing. Use the example paths from the skill directory and distinct output paths.

## Create

Ask for an editable leadership deck based on `service-pilot-deck.json`, with native exhibits, an action slide and a visual check.

Expected. The saved file has seven slides with a cover, metrics, a native chart with embedded data, a native 4×4 table, comparison columns, a process and a decision. The evidence slides have source credits, and saved speaker notes remain editable. The chart inputs are 18, 14 and 11 minutes. Inspect labels, fit, rail alignment and evidence hierarchy. The benchmark plan should produce no high-priority audit finding.

## Review

Use the separate test presentation if supplied. Otherwise audit and repair the new presentation above. The deliberate defects below apply only to the separate test file.

Ask for a read-only visual and structural design review of `layout-review-fixture.pptx`. Tell the agent that the blue callout on slide 2 is deliberate.

- Slide 1. Report `OFF_SLIDE_BOUNDS` for **Shiftable off-slide label**, `LOW_OBSERVED_CONTRAST` for **Pale caption**, and, when Arial resolves locally, a height fit estimate for **Short overflow box** and a width fit estimate for **Long unwrapped notice**. Verify visible spill and readability in the preview.
- Slide 2. Report `OVERLAP_REVIEW` between the editable explanation boxes and `TITLE_RHYTHM_REVIEW` for the shifted title. Preserve the intentional contained callout. It should produce no overlap finding.
- Slide 3. Report `SMALL_CHART_LABELS`, `CHART_CONTEXT_REVIEW`, `ALT_TEXT_REVIEW`, `TABLE_HEADER_REVIEW` and `SMALL_TEXT`. The chart has three categories and an embedded workbook. Verify labels, table headers and readability at presentation size.

## Repair

Ask for a fresh copy with only safe mechanical fixes and a short list of outstanding layout work.

Expected. Exactly one action moves **Shiftable off-slide label** inside the canvas. The original hash stays the same. The output audit clears that object's `OFF_SLIDE_BOUNDS` and retains the other layout findings. Only the first slide XML part changes. Speaker notes, the native chart and embedded workbook, and the native table remain intact. Render a fresh 3-page preview, inspect the changed slide and state the limits of native PowerPoint verification.

## Live-training creation

Build the [three-slide training example](training-layouts.json) and render it. Check for a one-line first title, editable before-and-after prompt fragments with labels, and four editable working-method stages with a feedback arrow. Open the report and verify the live-training profile, final deck digest, coverage counts, and actual renderer. Read the examples and labels at presentation size.

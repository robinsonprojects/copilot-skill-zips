---
name: infographic-content-checker
description: Audit an infographic proof against supplied source material. Check claims, labels, chart encoding, and reading order, and return an evidence-linked correction list in basic Copilot Chat.
---

# Infographic Content Checker

Use this skill when there is a draft graphic, a copy proof, or a transcription to check against approved source material. Accept files and pasted text the agent can inspect. Confirm what the audience should learn and which version is the reference. Work from the exact observed draft. When a label, graphic, or source is inaccessible or unreadable, mark that part unresolved.

1. Inventory the visible regions in intended reading order. Give each a locator such as hero statistic, second bar, footnote, or action link. Transcribe the exact text or describe exactly what the visual encodes. Record metric, value, unit, period, population, denominator, title, and surrounding qualifiers when relevant. Keep observed text distinct from a proposed correction.
2. Match each claim to an exact passage, table cell, or calculation in an approved source. Recompute derived figures and record the formula and rounding. Flag differences in units, scope, dates, definitions, denominators, and causal wording separately from arithmetic. Use full original scale and context to assess axes, bar lengths, legends, attribution, comparison baselines, and visual hierarchy. Review whether color or position alone carries meaning.
3. Use [the audit contract](references/audit-contract.md) to create a correction table. Prioritize issues that change the answer, decision, or next action, then fix readability and wording. For a conflicting source, show both entries and hold the related correction until the source owner resolves it. Never fabricate unreadable text, source authority, labels, or locations. If only a transcript is available, assess its content and proposed reading order. Keep placement, contrast, and visual encoding unverified.
4. If there are many comparable numeric labels, put the exact observed and sourced values into the [numeric fixture shape](examples/library-graphic-claims.json) and optionally run the bundled checker. It compares the transcribed entries. It does not read the graphic or establish which source governs.

   ```sh
   python3 scripts/check_numbers.py /actual/claims.json
   ```

   If execution is unavailable, apply the numeric checks manually. Keep the evidence and the visual review in the returned audit. Do not mark an image or source as checked merely because the numeric checker succeeded.
5. Return the audit first, then exact corrected copy or markup notes and a short source or artwork recheck list. Only draft new copy when the user asks or the correction is grounded. Return proposed placements as notes for the creator. Keep review and publication separate.

## Try it

> Audit the fictional Library Kit Checkpoint proof. Verify the figures against its source notes, identify the misleading visual, and give me the exact replacements that the evidence supports.

Use [the proof and source](examples/library-proof.md). Expect a matching 120 figure, a corrected 25.00% return figure, a sessions-versus-signups scope mismatch, and an unresolved visitors badge. The wording and baseline issues still need human visual review.

# Review and Repair Workflow

## Inspect the source and preview

1. Identify the original file, intended audience, slide size, template and scope. Use the PPTX as source for editable objects and the PDF or images as evidence of one renderer. Compare any supplied official PDF with the editable deck and flag meaningful differences.
2. Run `audit` and open the previews. Review the sequence and locate problems slide by slide. Confirm geometry and compare the rendered ink rather than judging from shape boxes alone. Rerender with native PowerPoint where available. Inspect relevant notes, hidden slides and appendices.
3. For each problem, record the slide index, title or object, observation, who it affects and a usable fix. If author intent is evident, give the evidence, such as a repeated photo bleed or background treatment. Tie ambiguous candidates to a visual observation or record them as unresolved.
4. Rank lost or unreadable content first, then conflicting overlap and contrast, then hierarchy, rhythm and consistency. Give users an actionable short list and the machine-readable report where requested.

| Finding | Evidence and interpretation |
| --- | --- |
| `OFF_SLIDE_BOUNDS` | A geometry measurement. Object rectangles can extend beyond visible ink. Inspect purposeful bleeds and transformed objects. |
| `TEXT_FIT_RISK` | A font and geometry estimate of text exceeding its frame. Review clipping, spill, hidden lines, unexpected autofit and collisions in the preview. |
| `RENDER_EDGE_TEXT_REVIEW` | Extractable PDF words within 2.5 pt of the edge when pages map to non-hidden slides. Inspect the actual presentation. The text layer cannot recover missing glyphs or prove clipping. |
| `OVERLAP_REVIEW` | Intersecting slide-level boxes. A contained text box on an earlier nontext backplate is treated as an intentional grouping candidate. Inspect ink and stacking when text intersects decorations, photos, other text, tables or plot regions. |
| `CROWDING_REVIEW`, `SLIDE_DENSITY_REVIEW` | Tight adjacent boxes or high prose volume. Check the functional gap between elements and how easily viewers find the point. |
| `TITLE_RHYTHM_REVIEW`, `NATIVE_TITLE_REVIEW`, `READING_ORDER_REVIEW` | Compare similar title layouts and inspect native titles and the Reading Order pane. Explicit section and cover roles are exempt from register comparisons. |
| `LOW_OBSERVED_CONTRAST` | Direct RGB screening ratio when opaque pairs can be observed. The screening ratios are 4.5:1 for ordinary text and 3:1 for large text. Verify theme colors, gradients and actual photographic regions visually. |
| `SMALL_CHART_LABELS`, `CHART_CONTEXT_REVIEW`, `CHART_DENSITY_REVIEW` | Inspect axis and legend labels, scale, units, crowded series and color dependency. Verify embedded values against the sources. |
| `SMALL_TEXT`, `TABLE_HEADER_REVIEW`, `TABLE_DENSITY_REVIEW`, `ALT_TEXT_REVIEW` | Check type size, cell wrap, meaningful headers, reading order and chart and image descriptions. Confirm header semantics and decorative marking in PowerPoint. |

Each finding includes slide index, evidence level, severity, code, object IDs and bounds where available, and supporting measurements. Bounds use points from the slide's top left. Cell coordinates are 1-based. Coverage lists the observed objects, measured fonts and solid-color checks. See `limits` for remaining boundaries and `render` for the actual renderer result.

## Repair in a copy

- The bundled repair moves a fully sized, unrotated, unanimated, isolated native text box that is slightly off slide. The box must fit after a move of at most 24 pt per axis, with no new or existing intersections outside an intentional enclosing backplate. Objects with detected text-fit risk or explicit autofit are excluded. The script patches the native position coordinates and preserves the other ZIP members. Signed presentations are copied without edits.
- For a deeper authorized fix, open a duplicate in PowerPoint or edit the particular object with locally available native authoring code. Use the slide number and object ID where available. Keep the wording, order, original data, notes and styling intent. Widen or heighten a clipped shape into clear space or redistribute nearby objects. For a difficult wrap, reflow the grid. Use a continuation slide when the required content needs more space and the user's scope permits it. Fix competing objects through positions, dimensions, reading order and layering. Enlarge tiny labels or make evidence-backed label changes within scope. Keep repaired charts and tables native and verify labels, values and headers.
- For review-only work, propose changes rather than editing the source. If the user requested repair and available tools cannot execute a native change, state what was fixed and give a concrete edit for each unresolved issue. Use actual rendered evidence where available.

Run the post-repair audit, rerender and inspect changed slides and neighboring title rails. Confirm text, slide order, notes, chart and table contents and intended alignments still match the brief. Report only completed edits and the checks that were actually possible.

## Coverage boundaries

Structural review reads the source without executing slide actions. Optional previews use LibreOffice with a private profile and Poppler output. Rendering is skipped for external resources other than clickable hyperlinks or packages with macro, ActiveX, custom UI or OLE markers. PowerPoint reflow, animations, embedded objects, theme effects, grouped children, font substitutions and reading sequence may require the native application. Verify in the native client only when that client is available.

## Check the report coverage

The JSON report lists eligible, checked, and skipped font-fit and contrast frames, with reasons. The live-training profile uses different thresholds for titles, body, takeaways, example labels, and process steps. A geometrically inferred title supports wrap checks and does not establish the presence of a native title placeholder. Full-slide background images and ornamental quote marks are counted separately from content overlap candidates.

Rendered text checks match editable content to extracted PDF words and line positions. Use the locally generated preview or a native PDF exported from the exact deck under review. A supplied PDF must match the page count, aspect ratio, and a visible title on each page used as evidence. Partial extraction is a review cue. It does not establish clipping by itself. Coordinate matches cannot verify glyph overlap, image semantics, or audience-size readability. Inspect the rendered slides and record what you actually saw.

The execution record contains the helper version, operation, input digest, and final deck digest. A create record identifies the bundled builder. An audit of a supplied PPTX cannot establish its prior authoring path. Keep the record with the reviewed deliverable when the workflow needs proof of which file and tool were used.

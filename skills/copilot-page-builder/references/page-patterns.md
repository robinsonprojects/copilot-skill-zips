# Native Page patterns

Pick the shape by the primary reader action. Combine patterns only when each contributes to the same outcome. Lead with the reason to use the Page or the decision in front of the reader. Place the key table, visual or task near the top, then evidence and follow-up. Use a heading outline before styling.

| Reader job | Useful structure | Check the output |
| --- | --- | --- |
| Learn or practice | Give a short objective, explain the concept, give an example, add guided practice and put the answer with its reasoning below. With supported interaction, separate a retry from a reset. | An unfamiliar reader can complete the exercise and see why the answer is right. |
| Compare options | State the criteria and who chose them. Use a side-by-side table of evidence, trade-offs and open questions. Provide a decision note and a place to record the next step. | Every option uses the same criteria. Missing evidence stays visible. |
| Calculate or try a scenario | Explain the formula, inputs with units, valid ranges, sample and output. Put the editable example in its own section. Keep synthetic scenarios separate from measured results. | Recalculate an ordinary case and verify the zero, missing, invalid and reset paths. Manual instructions work without native controls. |
| Review data or track progress | Start with the question, time window and data snapshot. Use one chart per useful comparison, exact values in a table and a short note explaining caveats. For a lightweight tracker, list fields, permitted values and the human owner. | Original totals, rates, units and dates reconcile. Show the timestamp supported by the source and avoid implying a live feed. |
| Follow a procedure or job aid | Give start and end conditions, role-labeled steps, decision branches, handoffs, exceptions and a checklist or flow. Preserve official order when it matters. | A reader can trace one ordinary path and one exception without relying on color or shape. |
| Plan a project, roadmap or agent | Begin with the outcome and current state. Show milestones or phases, dependencies, owners where known, validation and pending decisions. For agent planning, include trigger, source needs, output and a test. | A reader can tell what is proposed, confirmed, next and blocked. No dates or approvals have been created. |
| Prototype intake or a prompt tool | Show which input is needed, what is optional, validation, an example and what a complete draft would look like. Include an editable worksheet or template fallback. | A user can tell what the prototype accepts, when the result is ready, and who reviews it. The prototype does not imply permanent submission. |

## Make the rich blocks usable

- Use a table for precise values, status, side-by-side criteria and editable checklists. Put units in column headers and label blank, zero and unavailable differently.
- Use a chart when a visual comparison adds value. A line shows change over ordered time. Bars support category comparisons. Name the question, unit, measurement period, aggregation, denominator and data source. Provide equivalent labeled values and a short finding in text.
- Use an accessible diagram for dependencies, a sequence or a decision path. Use short text on the nodes, name each branch, show any loop and include a numbered text equivalent. Use a simple relationship list if a rendered diagram is unavailable.
- Give interactive elements descriptive action names, visible status and a supported keyboard path. Keep the core flow understandable without hover, motion or position. Put immediate error guidance next to the relevant input. If the current experience cannot run the control, show an editable template or worked example with the same calculation or decision path.
- Finish with the smallest next action supported by the work. Sources, data coverage, assumptions and material limitations can sit below the primary action.

The fictional [pilot review](../examples/pilot-review-brief.json) combines the data review, procedure map and what-if patterns. It keeps its three jobs distinct and gives all three a consistent source and reader outcome.

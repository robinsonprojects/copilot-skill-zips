# Page brief format

Build a clean authoring brief from the user's request. It belongs to the design step. Keep the original sources separate and give the user only the prompt and its handoff notes. [Worked example](../examples/pilot-review-brief.json)

The assembler takes a local UTF-8 JSON object. Keep each string on one line. Use plain text without control characters and keep each string under 1,601 characters. Within a list, use one item per content requirement, not a pasted source document. Each property below is required unless marked optional. Supply empty arrays when optional content is inapplicable. Use short lowercase identifiers such as `pilot-note` and `weekly-chart`.

| Property | What to describe |
| --- | --- |
| `title` | A useful Page title in the audience's language. |
| `purpose` | The job the Page helps a reader do. |
| `audience` | The reader's role, background, workflow and time needs. |
| `outcome` | What the reader should understand, do or decide. |
| `scope` | Population, process, period, prototype boundary and relevant exclusions. |
| `sources` | Named evidence register. See source fields below. |
| `sections` | One to 14 sections in reading order. Give each a unique `heading`, a `job`, a nonempty `content` list, a `sources` list of source IDs and an `elements` list of element IDs. Each element belongs to one section. |
| `elements` | Key visual or workflow blocks. Each has `id`, `kind`, `task`, `design`, and `fallback`. |
| `rules` | For each calculation, interpretation, or business rule, provide `id`, `status`, `statement` and `sources`. Status is `confirmed`, `proposed` or `unresolved`. A confirmed rule needs an available or intended-for-attachment governing source and may not cite an unresolved conflict. |
| `assumptions` | Scope and design assumptions a reader should see. Distinguish assumptions from facts and unknowns. |
| `risks` | `sensitive` and `high_impact` booleans, `production` array of unmet requirements and possible routes, and optional `human_review` text. `human_review` is required if either boolean is true. |
| `acceptance` | At least two objects with `check` and `expect` text. Specify actual input, behavior and expected output whenever possible. |
| `before_sending` | Essential attachment and permission notes for the requester. If empty, the assembler lists sources marked `attach` or provides a short source reminder. |

## Source fields

- `id` is unique. `title` is the exact readable name. `locator` is a source section, page range, filename, or verified link that can be used by the requester. `fit` describes the part of the Page the source supports and any relevant limits.
- `access` is `available`, `attach` or `unavailable`. Mark intended attachments as `attach` and require Chat to verify actual access. Do not ask the design script to access links or attachments.
- `authority` is `governing`, `reference`, `draft`, `conflicting` or `unknown`. Record authority separately from access. A fictional exercise may have a governing source for the exercise only.
- In `sections` and `rules`, use exact IDs from the source register. A section may reference unavailable or conflicting material if its content requirements tell the Page where the gap or conflict is and avoid conclusions that depend on it.

## Elements and interactions

Use `table`, `chart`, `diagram`, `checklist`, `template`, or `conditional-interaction`. Specify source-linked columns, labels or shapes in `design`, and a usable editable or textual equivalent in `fallback`. Keep the fallback useful enough to carry out the task.

For `conditional-interaction`, add an `interaction` object. It must define `inputs` and `flow` as nonempty text arrays, and `validation`, `result`, `incomplete`, `no_result`, `error`, and `reset` as text. Define permitted units and values, response to missing or bad input, how users learn what happened, and how to clear invalid or stale results. In `result`, give a readable derivation for any calculation, comparison or score.

During design, check source fit and actual native features. The script checks the brief's structure and assembles the prompt offline. It cannot confirm data accuracy, rights, native creation, or interaction support. For long or complex work, finish the prompt with a particularly important normal case, an edge case and a fallback case.

# Design a capability that changes the output

Use the smallest set of components that improves the user's outcome. Pick an output type and a hard case before writing operating steps. A Microsoft 365 agent, a skill attached to it, and files the skill later generates have different responsibilities.

| Need | Put it here | How to see the improvement |
|---|---|---|
| Understand when to run and what qualifies | Root instructions and short decision rules | A normal request triggers it. A neighboring request or unapproved action stays in the parent workflow. |
| Preserve organization-specific policy or current data | Approved agent knowledge or supplied inputs | Sources are cited. Dates and restrictions can change without editing the reusable skill. |
| Make a repeatable calculation, check or transformation | A bounded offline helper with known dependencies | Outputs agree with an independently calculated example and edge case. |
| Build a consistent artifact | A template or documented input shape, plus a representative example | The sample produces a usable file with predictable fields, types, layout or controls. |
| Detect quality problems | A dedicated review pass, preferably mixing structural checks and artifact inspection | The skill finds a deliberately flawed case and names the location and user impact. |
| Teach a choice that needs judgment | A reference with a small decision table and contrasting cases | The model chooses an appropriate branch rather than applying one rule to every input. |

## Contract before resources

- **Input.** Name the minimal fields and types. Define eligible sources, required context, duplicates, and incomplete or conflicting cases.
- **Output.** Specify the format and required sections or columns, order where it matters, value/units rules, and what a usable result lets the reader do. State if the user needs an editable original, a standalone file, or both.
- **Decision.** State how to proceed when evidence is missing or mixed. Separate known fact, inference and unresolved item. Make conservative assumptions only when they can be reversed.
- **Verification.** Pair output requirements with inspectable checks. A judgment call needs rationale. A repeatable calculation needs a known expected result. A visual layout needs a rendered or native review.
- **Recovery.** Say whether to repair a copy, ask for missing input, or return a partial result. Preserve sources, native editability, and author-approved constraints where applicable.

## Choose a resource with a purpose

- **HTML dashboard.** An input data contract defines units and allowed fields. A renderer offers filters, empty states and a narrow-screen variant. A synthetic fixture catches a filter count mismatch and checks whether hidden fields travel with the HTML.
- **PowerPoint or Word review.** A rules reference distinguishes geometry, structural evidence, and what the render shows. A flawed editable example proves the skill can find issues, preserve authored content, and report what it could not fix.
- **Data reconciliation.** A script isolates duplicate or ambiguous keys before comparing them. An example contains an add, a change, and an ambiguous row. A totals check confirms each source row was accounted for.
- **Procedure comparison.** Keep anchored citations and unchanged decisions where evidence warrants. Include a case where a moved heading should not be reported as a policy change.
- **Narrative or policy work.** A branching guide plus a before/after example may be enough. Add scripts only when parsing, counting, formatting or validation needs repeatability.

## Review an upgrade

Describe the consequence of each deficiency. Fix lost restrictions and unreliable outputs before optional polish. Classify the effect on callers and data contracts. Retest the failing case, a previously supported case, and any integration affected by a changed name, path or output field.

# Record contract - chat-first ontology

Adapted from the supplied Ontology-Work-skill.md for Microsoft 365 Copilot Agent Builder. These are draft exchange records, not database transactions. Use tables by default; JSON is optional on request.

## Snapshot and IDs

A snapshot is a UTF-8 JSON object with exactly two top-level arrays, `entities` and `relationships`. Supply both arrays, even if one is empty. Each supplied ID replaces that record's proposed current value in full. Omitted IDs in a partial update remain unchanged; announce partial coverage outside JSON. Never reassign an ID. Prior snapshots/history must be supplied to support comparisons; this skill does not retain them between chats.

IDs use 1-100 lowercase ASCII letters, digits, dots, underscores or hyphens, starting with a letter or digit. IDs are unique within each kind. Entity and relationship types are not interchangeable. Resolve endpoints using entity IDs, not names. Prefer short names such as elm, cove and r-elm-cove. Keep aliases as arrays and evidence as arrays, including single items.

## Fields

| Record | Required | Optional |
| --- | --- | --- |
| Entity | id, name, type, definition, evidence | aliases (array of nonempty names), question, review |
| Relationship | id, subject, predicate, object, scope, status, reason, evidence | exclusive (boolean), question, review |
| Evidence item | source, locator, date, origin, excerpt | sha256 |
| Human review | by, date, decision, note | None |

All scalar fields are nonempty text except exclusive. No additional fields in these records. Optional unknown values are omitted; required unknown date/origin/scope information uses the literal text `Unknown` or explicitly scoped text such as "Effective period unknown; fictional workflow only". For a definition without support, state the gap and use a labeled observation as evidence; never present that definition as established fact. Every evidence array contains at least one item. If no source observation supports a proposed claim, keep it in questions instead of inventing a record.

Known dates are real calendar dates in YYYY-MM-DD format. Evidence `date` is the observation date, not the effective period. A review date must be a known date; do not create a review when who/when/decision/note is missing. Scope includes applicable population/location and effective time or explicitly states which are unknown. For comparable claims, use consistent scope text. Entity evidence conveys whether a definition is documented, tentative or disputed in its excerpt/observation; entity records have no status field.

## Sources and evidence

- `source`: exact plain-text document title or supplied source label. No manual document URL or generated citation marker. In this lightweight adaptation it is not a workspace-relative path requiring a local file reader.
- `locator`: the precise available section, PDF page, worksheet/cells, CSV row/key, structured path, supplied excerpt lines or identifying phrase. State "Locator unavailable" when the source cannot provide a precise locator; flag reduced traceability.
- `date`: known observation date, or `Unknown`. Never substitute the current date for an unobserved earlier review.
- `origin`: independent underlying publication/source, or `Unknown`. Duplicate copies count once. Unknown independence cannot support corroborated status.
- `excerpt`: a minimal allowed quotation, or a clearly labeled observation/inference with its underlying passage. Keep sensitive content out of the map. Do not reproduce whole documents.
- `sha256`: optional lowercase 64-hex digest only if a trusted supplied artifact reports it; preserve it as supplied, not recomputed or verified. This skill cannot hash files. Do not silently replace an old fingerprint or infer verification from a digest.

Prior evidence remains historical when a source is changed, missing or inaccessible; note that outside the snapshot in coverage/evidence warnings and the change log. A changed file does not by itself reject a claim. Only reinspected evidence may support a renewed claim. No source access, origin independence or factual verification is established by JSON syntax.

## Evidence status

| Relationship status | Required meaning |
| --- | --- |
| verified | Directly applicable authoritative passage explicitly supports the claim; authority must be documented, not assumed from accessibility. |
| corroborated | At least two genuinely independent supporting origins were checked; copies count once and unknown origins do not count. Agreement is not policy authority. |
| inferred | Deduction from identified evidence; reason explains assumptions. |
| hypothesized | Testable possibility based on an observation; reason/question explains the test or evidence needed. |
| disputed | Applicable competing evidence retained and explained. |
| rejected | Evidence/reason rules out a prior claim in the stated scope; retain it for history, never for an established path. |

Only verified/corroborated links with available relevant evidence establish the default chain. An explicit uncertainty request adds inferred/hypothesized/disputed links in a separately labeled tentative chain. Human-declined and rejected links never establish a path. Warn about changed-unchecked, missing, partial or inaccessible evidence even when the historical status is verified.

## Reviews, conflicts and revisions

Review `decision` is exactly approved or declined. It records an explicit human decision, not an evidence-strength upgrade. Use a role or minimal approved reviewer label rather than unnecessary personnel details. Remove a review after substantive changes to a definition, relationship, evidence, scope, status or reason unless a fresh documented review applies. A declined definition calls for separate review of its related claims; do not automatically reject them or silently ignore the concern.

Set exclusive = true only when the source asserts one possible object for a subject/predicate/scope, such as sole operator. Multiple distinct objects in that same scope create a competing exclusive set. Compare dates, populations, locations and conditions before calling claims contradictory. Do not choose merely by file date; use documented authority or leave the conflict open.

Keep entity types and relationship subject/predicate/object/scope stable under an existing ID. If an endpoint, predicate or scope was wrong, reject the old relationship with the reason and add a new ID for the corrected claim. Changing status/reason/evidence under the same ID is allowed, with previous values retained in the supplied change history. Repeated identical records produce no proposed changes; do not claim database no-op enforcement.

Before proposing a complete snapshot, manually check required fields, ID uniqueness, endpoint existence, real known dates, allowed statuses, evidence arrays, origins for corroboration and stale review removal. If a mixed update contains a known invalid record, show the issue and withhold the complete proposed snapshot until corrected. Do not imply an atomic transaction or automated validator ran.

# Manual operations and capability limits

Use only selected sources and the earlier map supplied in the current conversation. These operation names describe reasoning procedures, not commands, API tools or guaranteed internal algorithms. The evidence operations require no runtime. Use the separate ontology-html-dashboard skill to render a requested downloadable dashboard.

| Intent | Procedure and output |
| --- | --- |
| Map/build | Inventory selected evidence; extract concepts and claims; manually check the proposed record set; return bounded tables and optional snapshot. Existing IDs must be preserved. No database is initialized. |
| Update | Obtain prior map, relevant new evidence and supplied history. Compare records by kind/ID. Propose only affected changes; omitted IDs remain unchanged. Retain old evidence in the change log and remove stale reviews. Withhold a complete revised snapshot if a known consistency error remains. |
| Explore | Match ID first, then names/aliases considering case, whitespace and Unicode differences without merging concepts. Return candidate IDs when ambiguous. Show incoming and outgoing links separately with original direction, status, scope, evidence and warnings. |
| Connect | Trace a short chain of supported links through the reviewed map. Preserve each arrow's original subject/predicate/object, even when traversing backward. Distinguish identical endpoints (zero hops) from no supported chain found in this reviewed subset. Do not claim a computed shortest path or global absence. |
| Challenge | Compare scope before identifying conflict. Flag disputed claims, competing exclusive objects, ambiguous aliases, copied origins, stale reviews and source warnings. Preserve both alternatives and name the missing settling evidence. |
| Gaps | List open questions, weak claims and entities with no supported links in the reviewed subset. Explain which available source observation led to each question. Do not invent omitted process steps. |
| Compare | Compare supplied snapshots by kind and ID. Report added, changed and unchanged records. Missing IDs are absent from the supplied comparison, not proven deletion. Warn about changed ID conventions or partial maps rather than inferring equivalence. |
| Audit | Perform manual record/evidence review: IDs, fields, endpoints, status, scope, independence, human reviews, source access and claim-to-passage fit. Report checks performed and not performed separately. No SQLite integrity or file fingerprint verification. |
| Visualize/export | Return copyable tables, a compact directed text diagram or optional JSON. This does not save files or change a database. If an actual attachment is unavailable, supply the content in chat; never fabricate a download link. |

## Established and tentative connections

Default links are verified/corroborated, with relevant evidence reviewed or available for the present question. Show historical links with evidence-access warnings separately. An explicit include-uncertain request permits inferred, hypothesized and disputed links in tentative exploration; never include rejected or human-declined claims as usable links. Record human review independently. A connection does not prove cause, ownership, integration or an operational effect.

For example, a reverse traversal from Lantern toward Elm must still express "Cove --hosts--> Lantern" and "Elm --operates--> Cove". State that the traversal follows the arrows backward; do not reverse the factual predicates.

## Comparing and updating

1. Confirm both maps describe the same scope and ID convention. If the earlier map is absent, ask for it; do not claim memory.
2. Match by kind and stable ID. Use evidence/context to resolve a changed label; uncertainty stays explicit.
3. Reinspect changed passages when accessible. Do not carry old verification forward solely because the earlier map says verified.
4. Preserve earlier values/evidence in a copyable change log. Missing evidence becomes a source warning, not automatic rejection. A source omission is unresolved unless a replacement/retirement is explicitly supported.
5. Correct endpoints/predicate/scope by rejecting the old relationship and adding a new ID. Retain old entity types; propose a distinct concept if reclassification is required.
6. Remove stale human reviews on substantive edits. Do not infer approval from a user's instruction to update the map.
7. Return proposed changes, affected IDs, evidence warnings and questions. A supplied full snapshot can be revised; partial updates must state that omitted IDs are unchanged. No committed transaction or immutable history is claimed.

## Manual acceptance examples

Use fictional-sources.md and fictional-snapshot.json together only for a demo.

- The baseline has three entities and two verified relationships; Elm to Lantern has two links. Cove's alias is Harbor. These counts are record counts, not database revisions.
- For April operator claims, use Cove as subject, operated by as predicate and identical April scope for Elm and Ivy. Mark both disputed and exclusive; preserve competing evidence. No established operator chain exists; both appear only as tentative links on request.
- The May correction explicitly confirms Elm for April. Update Elm's operator claim to verified and Ivy's to rejected, retaining the previous disputed values in the change log. May's observation date does not change April's effective scope.
- Shared alias Branch returns Elm and Ivy as candidates, without merging. Two copies of the April guide have one origin and cannot establish corroboration.
- An explicit fictional declined review excludes that claim even if its evidence status remains verified. A later substantive edit needs removal or replacement of its old review.
- A dangling endpoint, duplicate ID, invalid known date or unknown record field blocks a complete revised snapshot. Preserve the prior map and describe the error. This is a manual consistency requirement, not atomic storage.

## Boundaries from the original VS Code handoff

This skill performs manual evidence analysis. It does not provide automatic source retrieval, hashing, a database, transactions or cross-chat memory. The optional ontology-html-dashboard skill assembles local HTML from a bounded snapshot. Its structural and browser checks do not establish factual accuracy or source permissions.

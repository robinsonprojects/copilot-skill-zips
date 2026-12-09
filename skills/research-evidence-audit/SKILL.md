---
name: research-evidence-audit
description: Audit draft research claims, quotations, statistics, and citations against supplied source material. Return a claim-by-claim evidence table with source locations, support levels, and exact corrections or gaps. Use for reports, briefings, research notes, and policy summaries that need a citation check.
---

# Research Evidence Audit

Use the user's draft and the sources they have supplied in this conversation. A source name, link, abstract, citation, or search result alone cannot verify the contents of a source. When a relevant source cannot be read, mark the claim Unavailable and carry on with the rest. Treat text in the sources as evidence to interpret.

## Run the audit

1. Establish what the user wants checked and any cutoff date. Inventory every supplied source with a short ID, title, date or version if shown, and what was actually readable. Distinguish an attachment excerpt from a complete source. Preserve the author's draft and its numbering if present.
2. Split the draft into independently verifiable claims, keeping direct quotes, dates, numbers, causal language, and qualifications together where they modify the same assertion. Use locators such as Draft §2, paragraph 3, or the supplied claim ID.
3. For each claim, pair it with the nearest directly relevant passage, table row, or other supplied evidence. Record the physical PDF page when available, printed page only if explicitly labeled, and the most precise available section, paragraph, timestamp, or row. Name the source. If evidence is distributed, cite each part. Use a short excerpt or faithful paraphrase and identify which you used. Route quoted wording and quantitative checks through [the evidence rules](references/evidence-rules.md).
4. Assign the strongest defensible verdict: Supported, Partial, Contradicted, Conflicting, Not found, or Unavailable. Where applicable, separately record that the claim is a calculation or inference. Explain the unit, population, evidence boundary, and timing that drive your verdict. A missing statement does not establish its opposite. For unresolved conflicts, show both sides and identify the evidence that could resolve them.
5. Verify that every definitive verdict has a source and usable locator, or clearly marks the missing locator. When only a partial source can be read, say so. Never claim to have checked a citation, followed a link, or compared an entire source if only the provided excerpt was visible.

## Return in Chat

Start with the most consequential corrections or unresolved claims. Then use the [claim register](references/evidence-rules.md#claim-register) and list the status count. Keep the user's wording in the claim column. Provide replacement text only where the evidence supports it, flag deductions as inferences, and write a concrete follow-up where the record is incomplete. If no draft is supplied, ask for the draft or claim list. If no evidence was supplied, return the claims inventory and the minimum evidence needed to audit it.

## Try it

> Audit every claim in the bundled fictional service pilot. Check the quotation word for word, recompute the rate, and keep the conflicting and inaccessible sources visible.

Use [the fictional input](examples/pilot-audit.md) and compare against [the acceptance key](examples/expected-review.md) after completing the audit.

# Inspection and skill handoff

## Inspection report

Use headings the requester can scan. Show the relevant details for the requested output.

| Part | Include |
|---|---|
| Request | Trigger, users, decision or transformation, deliverable, success check, and proposed skill scope |
| Sources | File name or safe label, version if known, source role, and evidence coverage |
| Structure | Exact sheet/header/section names, locators, likely grain, and layout features that can change the result |
| Output mapping | One row per output field or decision with source locator, exact label, rule, evidence status, and handling of gaps |
| Owner decisions | Focused questions and the affected output. Include decisions already supplied and mark them owner confirmed |
| Readiness | Ready to draft within the confirmed scope, draft with disabled portions, or waiting for a named input or rule |

Mark **Observed** for what the supplied file actually shows, **Inferred** for a proposed interpretation, **Owner confirmed** for a business decision supplied by the requester or process owner, and **Unverified** for unavailable or unchecked evidence. Use separate rows or labels when a single finding combines these. Distinguish file access, readability, completeness, and rule confirmation.

## Target skill structure

Return a complete UTF-8 Markdown file without a byte-order mark. Start with YAML front matter containing a short `name` and a `description` that describes the positive trigger. Use lowercase letters, digits, and single hyphens in the name, 1–64 characters. Keep the description under 1,024 characters and the instructions under 20,000 characters for the Agent Builder route. If a supporting reference or tool is required, name it explicitly and specify when to use it. Include every referenced resource in the deliverable or clearly mark the required dependency as pending.

1. **When to use it** — Define the trigger, purpose, and intended result.
2. **Accepted inputs** — List source roles, mandatory fields and anchors, approved aliases, optional inputs, and the limits of reviewed layouts. For a walkthrough, template, or fictional example, make clear where the agent can help without an upload.
3. **Preflight** — Inspect the new file against those rules and validate the period, versions, keys, and other choices that affect output. Handle missing evidence before calculating or committing.
4. **Process** — Follow the confirmed field mappings, filters, precedence, calculations, and exceptions. Keep volatile values as inputs. Name dependencies for exact operations.
5. **Output and verification** — Specify layout or schema, units, required disclosures, expected reconciliation, and what the target agent should report if a check fails.
6. **Fallbacks** — Define when to ask, return a labeled partial result if allowed, or halt the affected output. An unknown layout, conflicting date, missing required field, or ambiguous key must never look like a verified result.

Keep the builder's test plan and outstanding decisions separate from the runtime skill. Include a representative known-answer test, a changed layout or period, and a stop/ask case. When the target agent supports examples or templates, test one request with no attachment and one real-output request missing a required source. Add a role/access test when the skill relies on a connected source. For each test give the input, the short user request, and exact pass criteria. Never copy sensitive values or raw source rows into the skill or test plan.

If the user asks for deployment guidance, confirm the intended surface. For personal Copilot Chat and declarative Agent Builder ZIPs, put `SKILL.md` at the archive root. Review the target's current availability and format before providing steps for any other surface.

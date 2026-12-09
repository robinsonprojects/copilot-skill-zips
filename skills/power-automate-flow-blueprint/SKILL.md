---
name: power-automate-flow-blueprint
description: Turn a described business workflow into a manually implementable Power Automate cloud-flow blueprint with trigger, connector actions, expression examples, failure routes and test cases. Use for preparing or reviewing a design handoff in basic Copilot Chat.
---

# Power Automate Flow Blueprint

Prepare a build sheet a maker can work through in the standard Power Automate designer. Reason from the workflow description, sample payloads, and schemas supplied in Chat. Keep this skill in the design and review role.

1. Record purpose, expected input, source and destination, owner, normal path, decisions, expected volume, and success condition. Identify the minimum fields and connection permissions each step needs. Use connector/action names supported by an available source or clearly mark them and any environment, license, or policy assumptions for maker verification. Use symbolic references for sites, lists, and accounts.
2. Use [the blueprint guide](references/blueprint-guide.md) to produce a maker-order action table. Specify trigger conditions, read/write mappings, conditions and scopes, expressions, expected outputs, and where each action lives in the designer. Distinguish expression-editor text from interpolated fields and actual trigger-condition syntax. Label exact internal names and data types explicitly. Keep null, empty, zero and false distinct where the business rule differs.
3. Define where duplicates can arise, how a stable key identifies the intent, what resource can enforce uniqueness, and how to verify an uncertain write. Explain safe retry behavior, normal skip versus terminal failure, timeouts, run-after configuration, and concurrency. Make test cases for ordinary input, missing input, a repeated event, and a service failure. Cover expanded cases when the action is consequential or the user provides the boundary.
4. If script execution is available, use `python3 scripts/check_blueprint.py examples/fictional-queue-blueprint.json` or an actual path to a matching author's spec. It checks the blueprint structure and references. It never evaluates workflow expressions or connects to a service. With Chat alone, trace the action table, dependency conditions, selector names, record mappings, duplicate handling, and expected outcome for each input by inspection.
5. Return the **build sheet**, **expression cards** with insertion location, **test matrix**, and **unknowns for the maker**. Keep the implementation and authorized test run with the maker. Record unresolved license or data permissions without implying that a connector, credential, policy or production result was confirmed.

## Try it

> Use the fictional equipment-request queue example. Give me the maker build order, the exact expression cards, and tests for a clean request, blank title, simultaneous duplicate events, and an uncertain write.

Use [the fictional blueprint](examples/fictional-queue-blueprint.json) and [the worked maker handoff](examples/fictional-queue-handoff.md). Confirm that both replays and concurrent arrivals preserve one queue row when the destination's unique key is enforced. Check replay recovery only when the destination's identity fields match.

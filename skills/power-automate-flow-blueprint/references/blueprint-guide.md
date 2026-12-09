# Blueprint guide

## Handoff sections

1. **Intent and prerequisites.** Outcome, success, trigger, source and destination, owner, minimum permissions, run-history visibility, and license or connector assumptions. Use symbolic values for data sources and preserve their exact field names and types from the supplied schema. For no-license users, the skill prepares the plan in basic Copilot Chat. The maker's own Power Automate entitlement and connector rules govern execution in the destination.
2. **Action table.** Designer action/group, internal action ID, branch or scope, run-after status, input mappings, condition, output and side effect. Include named terminal states the maker can find in the run history. Distinguish expected empty records from a failed lookup. Avoid external sends or broad writes in an example.
3. **Expression cards.** Show the exact expression, expected type and insertion location. Use the Expression editor for expressions such as `trim(coalesce(triggerBody()?['Title'], ''))`. Trigger conditions are a distinct setting and normally include a leading `@`. Plain text interpolation uses `@{...}` only where supported. Use designer dynamic content when it is safer than guessing a connector property name. Verify operating data types before casting.
4. **Idempotency and error behavior.** Prefer a stable business-event key and uniqueness enforced by the destination. A search before a write alone has a race. Reuse a known key during retries and inspect the target after timeouts or ambiguous requests. Treat a transient read differently from a repeated non-idempotent write. Decide what should happen on no match, multiple matches, failed response, timeout and skip. With real error reporting, retain only necessary information.
5. **Test and release.** Show sample input, expected branch, attempted side effects, stored rows and terminal status for every case. Ask the maker to use an authorized sandbox, inspect outputs and run-after statuses, and decide whether to enable the tested flow.

## Optional local blueprint contract

The included helper reads one JSON object with `title`, `trigger_fields` (list of known top-level field names), `steps`, and `tests`. Steps are ordered as in the handoff. A step contains `id`, `kind` (`compose`, `condition`, `scope`, `read`, `write`, `terminate`), `action`, `detail`, and optional `parent` and `branch`. The parent must be an earlier scope or condition. Use `branch: "yes"` or `"no"` only for children of a condition.

Each step can supply `run_after` with earlier sibling step IDs mapped to status arrays using `Succeeded`, `Failed`, `TimedOut`, or `Skipped`. A step can also supply an `expressions` map of insertion-place labels to plain one-line expressions. The checker spots unknown action IDs in common copied selectors and direct top-level trigger fields. Test objects contain `name`, `scenario` (at least `normal`, `invalid`, `duplicate`, and `failure` across the plan), `input`, and `expected`. The sheet may carry detailed settings and test steps separately.

The checker verifies this document's logical shape. It does not interpret expressions, validate arbitrary dynamic content, infer cross-branch availability, import a flow, or test scheduling, delivery, licensing, or deployment in the tenant.

## Microsoft references

- [SharePoint connector actions and triggers](https://learn.microsoft.com/en-us/sharepoint/dev/business-apps/power-automate/sharepoint-connector-actions-triggers)
- [Power Automate error handling, scopes and run-after](https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/error-handling)
- [Workflow expression reference](https://learn.microsoft.com/en-us/azure/logic-apps/expression-functions-reference)

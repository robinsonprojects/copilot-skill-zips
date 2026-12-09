# Diagram and source contract

Assign every confirmed workflow node and transition a visible source locator. A section and paragraph, step number, page, revision reference, or supplied transcript time can provide reproducible evidence. Keep the role with the action so the text path remains usable without visual lanes. For an unresolved continuation, name the reason and cite the source that establishes the gap.

## Optional JSON builder input

The top-level object has `title`, `source`, optional `direction` (`TD` or `LR`), `nodes`, and `edges`. Each node has `id`, `kind`, `label`, `role`, and `locator`. IDs start with a lowercase letter and use only lowercase letters, digits, or underscores. Kinds are `start`, `action`, `decision`, `end`, and `unresolved`. Each edge has `from`, `to`, `label`, and `locator`. Labels on single-path transitions can be blank. Decision outcomes must have distinct, nonblank labels. The script writes its Markdown output to Chat or stdout. JSON is read from the named local input only.

The map must have one start and at least one terminal path. Every node must be reachable from the start and able to reach an end or an explicitly unresolved exit. Non-decision actions take one outgoing path. Decisions take at least two labeled paths. Valid documented corrections can loop. A loop with no possible exit requires source review. Start nodes have no incoming transitions and ends or unresolved points have no outgoing transitions.

## Manual (no script)

Make a step register with ID, role, label, type, and locator. Then list outgoing transitions with condition, destination, and locator. Compare the register with the source before writing a Mermaid block. Trace every path from the start and confirm a terminal path is possible from each point. Use clear short labels, safe node identifiers, role grouping or role-prefixed labels, labeled decisions, and no external links or clickable actions inside the diagram.

Finish with an accessible numbered path and the source crosswalk. A specialist owner should resolve contradictory procedures or missing continuation rules. Keep proposals outside the confirmed map.

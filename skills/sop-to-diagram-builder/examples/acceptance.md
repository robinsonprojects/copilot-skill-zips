# Fictional supply request acceptance checks

- Main outcome is submit, check completeness, decide approval, log and close as approved.
- Missing information returns to the requester. Corrected requests loop to the same completeness check.
- A declined request closes as declined. It does not log approval.
- A service outage leads to a status log and an explicitly unresolved continuation. Preserve the absence of an owner or resumption rule.
- All nine nodes and all nine transitions have locators in the supplied procedure. Mermaid and the text paths use the same step and outcome names.
- An unlabeled decision outcome fails structural validation. An action loop that cannot reach a terminal path fails structural validation. A missing locator or missing referenced node also fails.

# Equipment Queue maker handoff

The source and target are fictional lists. The source has a standard numeric SharePoint item ID and confirmed single-line text fields named Title and OwningTeam. The target Equipment Queue has Title and OwningTeam text fields, a single-line text SourceKey field with **Enforce unique values** already configured, and a Number field called SourceItemId. Retain the source key and ID as immutable correlation values. Copilot has not checked the actual permission, connector, or list setup.

## Build order

1. Use the SharePoint **When an item is created** trigger on the fictional source list. The destination is a different list to keep writes out of the source trigger.
2. Create Compose steps named Normalize_Title and Normalize_Team. Use their Expressions from the companion JSON. Use a Condition titled Valid_Request, with its Expression as the left value and Boolean true as the right value. A failed validation branch terminates as Failed with code InvalidRequest before any write.
3. In the valid branch, compose Source_Key. For source item 41 the result is `LanternRequest-41`. Create a Try_Write scope under the valid branch after it succeeds. Inside the scope use the SharePoint **Create item** action, with the four target field mappings shown in the JSON. If retry settings are available, select no automatic retry for this write during the first test.
4. In the same valid branch add successors to Try_Write for its success and its error outcomes. Run Created only on Succeeded. Configure Recover_Write to run only after Try_Write has Failed or TimedOut. These are designer run-after conditions on the scope result.
5. In Recover_Write, add **Get items** with an exact key Filter Query and Top Count 2. For item 41 the evaluated filter must be `SourceKey eq 'LanternRequest-41'`. The fixed prefix and numeric trigger ID make this fixture's filter value predictable. If your real key can contain quote characters, the maker must escape them for OData or use another controlled key representation. Validate that a permission or service failure stays a failed recovery.
6. On successful lookup, check that the result array contains exactly one item before reading its first item. If exactly one, compare its numeric SourceItemId to the current trigger ID. If they match, terminate as Succeeded with the existing row verified. If the identity differs, zero or multiple rows are returned, or lookup fails, preserve a Failed outcome and investigate before manually replaying. A replay verifies identity, not whether mutable title or team have since changed.

Name steps as shown or select the equivalent dynamic content. Check the action IDs the designer generated before pasting expressions that call `outputs()` or `body()`. In the sample all expression cards go into the Expression editor without a leading `@`; set Condition cards as Boolean expressions if the designer's standard left and right fields are used. Test the evaluated Filter Query before relying on its result.

## Expected test results

- A valid first event creates one row.
- A blank or missing required value creates zero rows.
- Two valid events for source ID 41 result in at most one row under the unique-key constraint. In the repeat run, the failed write branch can verify the prior row and finish successfully.
- A failure before a confirmed write, a timed-out recovery, or an identity mismatch stays unresolved/failed. A timeout after a confirmed commit can recover with one row.
- Test permission without write access, and without read access on the recovery path, in an authorized test setup. Avoid turning permission failures into an unconditional successful result.

These are expected results for manual testing, not production execution evidence.

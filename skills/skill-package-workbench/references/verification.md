# Package verification and release

Check the candidate in this order so a valid ZIP never hides a weak workflow.

| Check | Evidence to look for |
|---|---|
| User task and routing | A plausible prompt in staff language triggers it. A similar but unrelated prompt skips it. Conflicting instructions still defer to the parent agent's governing rules. |
| Result contract | A fixture produces the exact expected result, including types, values, evidence, and missing/ambiguous cases. Repeated runs behave as intended. |
| Resources | Every resource has a purpose, is present at the exact referenced path, and is opened or exercised when practical. Relocated files and legacy input still work when in scope. |
| Safety and data | Code and instructions use the expected data, destinations, and capabilities. Hashed ZIP inspection matches the reviewed content. Examine embedded or hidden data in HTML and Office assets, archive metadata, outbound references, and unintended changes. |
| Runtime and presentation | Run tools only in a compatible environment. Open Office files, render intended views, and verify downloaded controls as appropriate. If a tool is missing, verify the safe fallback and describe the gap. |
| Package and delivery | Reopen the ZIP and check the members, root metadata, and actual name. Confirm a real download is available. Confirm existing agent capacity only when counts are known. |

## Design tests that can fail

For each case write a staff prompt, minimal fictional inputs, an expected route, a result that can be observed, and the behavior that would make the case fail. Examples:

- **Success.** The attachment contains three records and only two qualify. Verify the result has two positive rows with the expected values.
- **Boundary.** A row is ambiguous or content is too wide. Check how the skill isolates the row or reports the overflow and whether it preserves evidence.
- **Skip.** A reasonable nearby request is outside the task or asks for a restricted operation. Preserve the parent workflow.
- **Fallback.** Remove a named fixture input, use an unsupported file, or simulate a missing renderer. Check for a useful status and absence of claimed success.

A reasoned walkthrough is a desk review. Successful script execution is local evidence. A plan marked `planned` is an expectation. Report native-client previews, actual Copilot activation, and downloaded filenames only when observed.

## Read-only security review

Start with the package instructions, then trace input through parsing, tools, file writes, and deliverable. Check bundled paths and selectors, executable dependencies, active documents, untrusted markup, generated HTML, hidden columns and records, notes, metadata, secrets, and customer or patient identifiers. Review whether a script uses the permissions or data it actually needs. Review external integrations separately through their approved agent configuration. A static scan assists this review. An uploader's sandbox does not control a file after download.

Use the local ZIP helper's report as a structure check. Use the review tools available to the author for a separate security assessment. If an artifact is incomplete or evidence is unavailable, preserve the facts and state the difference between a tested outcome and intended behavior.

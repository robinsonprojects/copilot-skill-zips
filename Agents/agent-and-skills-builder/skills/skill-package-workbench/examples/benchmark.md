# Fictional package benchmark

Build the child skill by running the commands in the Workbench skill instructions with fresh output paths. Expect `readiness-checklist.zip` containing exactly three files. The single root `SKILL.md` references a readiness rules guide and the fictional library pilot. The separate JSON report lists an agent footprint of two skills and seven files under the provided counts, plus three planned cases. The plan, body source, and release report stay outside the ZIP.

Audit the saved ZIP and compare the SHA-256 to the build report. In a scratch copy of the source plan, remove the readiness rules file from the resource list while leaving its reference. The build should stop before writing a release. For a capacity check, set the retained-skill count to eight and the retained-file count to eight. That build should also stop. For a no-overwrite check, run the original command again with the same output directory.

Try it in a test agent after uploading the Workbench ZIP.

> Use Skill Package Workbench to build a reusable readiness-checklist skill from the fictional library pilot. Include rules for missing evidence and conflict, a fictional practice prompt, and a real child ZIP. Verify the archive before returning it.

Download and reopen the generated child ZIP. If it is attached to a separate test agent, use the planned cases to verify the actual checklist behavior and the recap near-miss. A successful parent build does not verify the child's activation.

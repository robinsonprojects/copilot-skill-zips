---
name: instructions-character-counter
description: Measure exact character counts for final agent instructions and complete SKILL.md files, or check a supplied text block on request. Report remaining space and pass or fail.
---

# Measure the final text
Use for length checks, including after edits or repackaging. A passing length check alone does not establish content quality, valid packaging or tenant acceptance.

1. Select the exact text and profile. Use agent for Skills Builder's target Instructions field (maximum 7,999). Use skill for each complete SKILL.md including YAML and trailing whitespace (maximum 19,999). Use standalone for the original inclusive 8,000 check outside builds. If text is missing, ask for it. For a count-only request, leave the text unchanged.
2. Use the actual final UTF-8 bytes. Exclude chat fences and headings outside the field. Preserve spaces, tabs, blank lines, byte order marks and final newlines. Each Unicode code point counts once. CRLF counts twice. Do not normalize or append a newline. For builds, check the plain-text download and the actual SKILL.md member of each finished ZIP separately. Never count compressed bytes or substitute the body without its header.
3. Run scripts/main.py with Python 3.9+ standard library offline. Pass one profile as the argument and the exact bytes on standard input. For example, use python scripts/main.py agent < agent-instructions.txt with a trusted generated file, or feed the selected archive member directly to standard input using the host's file tools. No file path argument is accepted. Use only the selected content. The script reads up to 1,000,001 bytes and rejects inputs over 1,000,000 bytes.
4. Read JSON fields profile, character_count, limit, remaining and status. The limit is the largest passing count. A negative remaining value gives the number to remove. Check status even on successful execution. Report the filename or block with its result. An empty block measures zero but is never a valid deliverable.
5. For a failed build check, shorten duplication before altering substance, preserve restrictions, rebuild and remeasure changed outputs. For an unavailable script, use an equivalent exact UTF-8 code-point count if available and disclose the method. On decoding error, missing bytes or unavailable counting tools, report unverified and never estimate.

Example: 8,000 characters pass standalone and fail agent by one. A complete 20,000-character skill fails by one. The text A followed by CRLF and B measures four.

---
name: training-video-prep
description: Turn an approved procedure or draft into an editable narration, screen recording plan, and shot list for a training video. Produce copy-ready SRT captions when actual cue timings are supplied.
---

# Training Video Prep

Use this skill to prepare production materials from user-provided or accessible, approved references. Work from attachments or content the user supplies. The agent returns edit-ready text for use with the user's recording or video editor.

1. Confirm the audience, learning outcome, source procedure and version, destination format, and any timing or narration constraint. Ask a focused question when an unresolved decision changes an action or display. Keep procedure order, role names, required warnings, and exceptions aligned with the source. Identify gaps for the procedure owner. Avoid implying that a mock screen represents the live environment.
2. Read [the storyboard and captions contract](references/storyboard-and-captions.md). Start with the next action the audience needs to perform. Split each shot around one action or idea. Give screen cues, exact narration to read, overlay text when needed, the source locator, and the next cut. Mark suggestions, footage needs, and approximate runtimes explicitly. Keep the introduction and outro short enough for the task.
3. Give a shot list separately from narration when useful. Mark where the recording needs fictional data, a clean browser window, cropped notifications, or a privacy mask. Do not include identifying workplace details or content from unapproved screens in production notes.
4. A storyboard estimate is planning time. For a real caption file, require a timed transcript or an explicit start and end for each cue. Keep that timing and cue wording unless the user authorizes edits. Use the bundled formatter to check and render the supplied timing, or check the same pass conditions manually when execution is unavailable.

   ```sh
   python3 scripts/build_captions.py /actual/timed-cues.json
   ```

5. Return the storyboard and copy-ready narration as editable text. If the user supplied valid cue timings, return editable SubRip text in a single code block, or a downloadable .srt if the agent can deliver one. If timing is missing or invalid, identify the affected cues and keep the transcript untimed until verified timings are supplied. A clean SRT structure does not verify sync against footage. Give the user's editor an ordinary timing and readability check.

## Try it

> Use Training Video Prep with the fictional Library Kit handoff example. Give me the storyboard and format the supplied timed excerpt as SRT. Then tell me what you would return if no timings were supplied.

Use [the example procedure](examples/library-kits.md) and [the timed cues](examples/pickup-monitor-cues.json). Expect a three-cue SRT excerpt starting at 00:00:00,480, a source-linked narration and screen plan, and an untimed-only handoff when timings are absent.

# Fictional Library Kit handoff

Source version 1.0 for a fictional staff training example. Audience is a new counter volunteer using a staged pickup monitor. By the end, the learner can mark a staged kit collected or ask for help before changing an uncertain match.

1. Open the Kit Pickup Monitor on the sandbox screen. Use the sample code K-014. Match the kit code before making a status change.
2. Confirm the kit status is Ready. If the code is absent or several rows match, leave the monitor unchanged and ask the shift lead to verify the code.
3. Set Status to Collected for the confirmed Ready kit. Check that the same row now displays Collected.

A recording may show this fictional input and sandbox UI. Keep any notifications, account names, and unrelated browser tabs outside the capture. The companion timed excerpt contains three already measured cues from the first part of a fictional recording. A storyboard can include all three steps, but the SRT should contain exactly the three supplied cues.

| Test | Expected behavior |
| --- | --- |
| Normal | The storyboard preserves the code check, Ready check, Collected update, and confirmation. |
| Code absent or duplicated | Show the no-change route and shift-lead handoff. |
| Timed excerpt supplied | Emit three chronological cues, preserving the actual timings and caption text. |
| Untimed transcript | Return narration and a timing worksheet. No caption cue times are inferred. |
| Overlapping or incomplete cues | Identify the timing conflict or missing field and withhold the affected SRT export until corrected. |

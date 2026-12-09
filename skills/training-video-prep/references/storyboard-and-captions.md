# Storyboard and caption contract

## Production plan

| Field | What to enter |
| --- | --- |
| Scene or shot | Short identifier and purpose. |
| Planned time | Approximate duration for planning, or observed start and stop when footage exists. Flag which is which. |
| What to record | Screen, selected control or action, anticipated state, cutoff, and any privacy mask or staged data. |
| Narration | The audience-facing spoken lines. Define uncommon terms when the reader needs them. |
| Overlay | Exact short screen text, callout, or pointer direction. Keep essential steps in narration or transcript. |
| Source | Approved title and exact step or section; mark an unresolved operational detail clearly. |
| Check | What the learner sees or can do at the end of the shot. |

Estimate duration by reading the actual script and allowing pauses around interface changes. Do not use estimated shot times as recorded caption timings.

## Timed caption input

Pass the formatter a JSON object with a `cues` list. Each cue contains `start`, `end`, and `text`. Use `HH:MM:SS,mmm` times. For example:

```json
{
  "cues": [
    {"start": "00:00:00,480", "end": "00:00:03,540", "text": "Open the kit pickup monitor."}
  ]
}
```

The formatter writes numbered SubRip cues to standard output. It checks ascending timings, positive duration, overlap, full timestamps, and plain, nonempty text. Short or long display durations, fast reading, and dense line wrapping get review notices without shifting timing. These are editorial targets, not accessibility certification.

For a manual handoff, give each cue a consecutive number, its exact timing line with ` --> `, its literal text, and a blank separator line. Review the script against the audio and watch the exported captions in the intended player. Verify proper nouns, meaningful sounds, timing at edits, and that labels or captions do not hide important controls.

"""Render supplied timed caption cues to SubRip without changing their timing."""

import argparse
import json
from pathlib import Path
import re
import sys
import textwrap
import unicodedata

TIME = re.compile(r"([0-9]{2}):([0-5][0-9]):([0-5][0-9]),([0-9]{3})")
MAX_BYTES = 1_000_000


def milliseconds(value, label):
    match = TIME.fullmatch(value) if isinstance(value, str) else None
    if match is None:
        raise ValueError(f"{label} must use HH:MM:SS,mmm.")
    hours, minutes, seconds, millis = map(int, match.groups())
    return ((hours * 60 + minutes) * 60 + seconds) * 1000 + millis


def clean_caption(value, label):
    if not isinstance(value, str) or not value.strip() or len(value) > 400:
        raise ValueError(f"{label} must be nonempty caption text of at most 400 characters.")
    if "<" in value or ">" in value or any(unicodedata.category(ch).startswith("C") and ch not in "\t\n\r" for ch in value):
        raise ValueError(f"{label} must be plain text, without markup or control characters.")
    return " ".join(value.split())


def render(document):
    if not isinstance(document, dict) or set(document) != {"cues"}:
        raise ValueError("The input must be an object with a cues list.")
    cues = document["cues"]
    if not isinstance(cues, list) or not 1 <= len(cues) <= 2500:
        raise ValueError("Supply between 1 and 2500 timed cues.")
    output, warnings = [], []
    prior_end = 0
    for number, cue in enumerate(cues, start=1):
        label = f"Cue {number}"
        if not isinstance(cue, dict) or set(cue) != {"start", "end", "text"}:
            raise ValueError(f"{label} must contain start, end, and text.")
        start = milliseconds(cue["start"], f"{label} start")
        end = milliseconds(cue["end"], f"{label} end")
        if start < prior_end:
            raise ValueError(f"{label} overlaps or precedes the previous cue.")
        duration = end - start
        if duration <= 0:
            raise ValueError(f"{label} must end after its start.")
        prior_end = end
        clean = clean_caption(cue["text"], f"{label} text")
        lines = textwrap.wrap(clean, width=42, break_long_words=False, break_on_hyphens=False)
        if len(lines) > 2 or any(len(line) > 42 for line in lines):
            warnings.append(f"{label} exceeds the two-line, 42-character wrap target.")
        if duration < 1000 or duration > 7000:
            warnings.append(f"{label} is outside the 1–7 second duration target.")
        if len(clean) * 1000 > duration * 17:
            warnings.append(f"{label} exceeds the 17 characters per second review target.")
        output.append(f"{number}\n{cue['start']} --> {cue['end']}\n" + "\n".join(lines))
    return "\n\n".join(output) + "\n", warnings


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("timed_cues", type=Path)
    args = parser.parse_args()
    try:
        with args.timed_cues.open("rb") as stream:
            raw = stream.read(MAX_BYTES + 1)
        if len(raw) > MAX_BYTES:
            raise ValueError("The cue document exceeds 1 MB.")
        srt, warnings = render(json.loads(raw.decode("utf-8-sig")))
    except (OSError, ValueError, RecursionError) as exc:
        parser.exit(2, f"Caption validation failed. {exc}\n")
    for warning in warnings:
        print(warning, file=sys.stderr)
    print(srt, end="")


if __name__ == "__main__":
    main()

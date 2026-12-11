"""Measure one UTF-8 stream without reading paths or retaining its content."""
import json
import sys

profiles = {"standalone": 8000, "agent": 7999, "skill": 19999}
mode = sys.argv[1] if len(sys.argv) == 2 else "standalone"
if len(sys.argv) > 2 or mode not in profiles:
    print(json.dumps({"error": "Choose standalone, agent or skill."}))
    sys.exit(2)
try:
    raw = sys.stdin.buffer.read(1000001)
    if len(raw) > 1000000:
        raise ValueError
    text = raw.decode("utf-8")
except (ValueError, OSError):
    print(json.dumps({"error": "Supply one valid UTF-8 stream of at most 1000000 bytes."}))
    sys.exit(2)
limit = profiles[mode]
count = len(text)
print(json.dumps(dict(profile=mode, character_count=count, limit=limit,
                      remaining=limit-count, status="pass" if count<=limit else "fail")))

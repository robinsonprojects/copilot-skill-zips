"""Check a local Microsoft Forms plan. This helper does not connect to Forms."""
import argparse
import json
import re
from pathlib import Path

END = "END"
QUESTION_TYPES = {"choice", "multi-choice", "text", "rating", "date", "ranking", "likert", "nps"}
ID_PATTERN = re.compile(r"[A-Za-z][A-Za-z0-9_-]{0,31}\Z")


def need(condition, message):
    if not condition:
        raise ValueError(message)


def nonblank(value):
    return isinstance(value, str) and bool(value.strip())


def key(value):
    return nonblank(value) and bool(ID_PATTERN.fullmatch(value))


def unique_map(pairs):
    values = dict(pairs)
    need(len(values) == len(pairs), "JSON contains a duplicate key")
    return values


def read_plan(path):
    with path.open("rb") as handle:
        raw = handle.read(262145)
    need(len(raw) <= 262144, "Plan exceeds 256 KiB")
    return json.loads(raw, object_pairs_hook=unique_map)


def check_scoring(question, evidence, options, mode):
    qid = question["id"]
    points = question.get("points")
    need(type(points) is int and 0 <= points <= 1000, f"{qid}: invalid points")
    if points == 0:
        need(not any(field in question for field in ("correct", "rubric")),
             f"{qid}: an unscored question cannot have a key or rubric in this contract")
        return
    need(mode == "quiz", f"{qid}: Form cannot contain scored questions")
    if question["type"] in {"choice", "multi-choice"}:
        correct = question.get("correct")
        need(isinstance(correct, list) and bool(correct) and all(key(c) and c in options for c in correct),
             f"{qid}: list valid correct option IDs")
        need(len(set(correct)) == len(correct), f"{qid}: repeated answer key")
        if question["type"] == "choice":
            need(len(correct) == 1, f"{qid}: single choice requires exactly one correct answer")
        need(nonblank(question.get("explanation")), f"{qid}: explain the correct answer")
    else:
        need(question["type"] == "text" and nonblank(question.get("rubric")),
             f"{qid}: only text with a manual rubric is supported for non-choice scoring")
    source = question.get("source")
    need(isinstance(source, dict), f"{qid}: supply answer evidence")
    eid = source.get("evidence_id")
    quote = source.get("quote")
    need(key(eid) and eid in evidence and nonblank(quote) and nonblank(source.get("locator")),
         f"{qid}: supply evidence ID, locator, and quote")
    norm = lambda value: " ".join(value.split())
    need(norm(quote) in norm(evidence[eid]), f"{qid}: answer quote does not match the supplied excerpt")


def get_routes(question, options, following):
    qid = question["id"]
    if "routes" not in question:
        return {"NEXT": question.get("next", following)}
    need(question["type"] == "choice" and "next" not in question, f"{qid}: routable type is single choice")
    routes = question["routes"]
    required = set(options) | (set() if question["required"] else {"SKIP"})
    need(isinstance(routes, dict) and set(routes) == required, f"{qid}: map all choices and any optional skip")
    return routes


def check(plan):
    need(isinstance(plan, dict), "Plan must be a JSON object")
    mode = plan.get("kind")
    need(mode in ("form", "quiz") and nonblank(plan.get("title")), "Supply kind (form/quiz) and title")
    evidence = plan.get("evidence", {})
    need(isinstance(evidence, dict) and all(key(k) and nonblank(v) for k, v in evidence.items()),
         "Evidence must map IDs to supplied excerpts")
    questions = plan.get("questions")
    need(isinstance(questions, list) and 1 <= len(questions) <= 200, "Supply 1–200 questions")
    need(all(isinstance(q, dict) and key(q.get("id")) and q["id"] != END for q in questions), "Invalid question ID")
    positions = {question["id"]: offset for offset, question in enumerate(questions)}
    need(len(positions) == len(questions), "Duplicate question IDs")
    edges = {}
    for i, question in enumerate(questions):
        qid = question["id"]
        qtype = question.get("type")
        need(type(qtype) is str and qtype in QUESTION_TYPES and nonblank(question.get("prompt"))
             and type(question.get("required")) is bool, f"{qid}: invalid type, question, or required setting")
        options = question.get("options", {})
        need(isinstance(options, dict) and all(key(k) and k not in {"SKIP", "NEXT", END} and nonblank(v)
                                                for k, v in options.items()), f"{qid}: invalid option ID or text")
        if qtype in {"choice", "multi-choice"}:
            need(len(options) >= 2 and len({v.strip().casefold() for v in options.values()}) == len(options),
                 f"{qid}: use distinct options")
        following = questions[i + 1]["id"] if i + 1 < len(questions) else END
        check_scoring(question, evidence, options, mode)
        edges[qid] = get_routes(question, options, following)
        for target in edges[qid].values():
            need(key(target) and (target == END or (target in positions and positions[target] > i)),
                 f"{qid}: branch target must be a later question or END")
    start = questions[0]["id"]
    reachable = {start}
    for qid in positions:
        if qid in reachable:
            reachable.update(edges[qid].values())
    need(all(qid in reachable for qid in positions),
         "Unreachable questions: " + ", ".join(qid for qid in positions if qid not in reachable))
    bounds = {END: (0, 0)}
    for question in reversed(questions):
        qid = question["id"]
        lo = min(bounds[target][0] for target in edges[qid].values())
        hi = max(bounds[target][1] for target in edges[qid].values())
        bounds[qid] = (question["points"] + lo, question["points"] + hi)
    minimum, maximum = bounds[start]
    return {
        "questions": len(questions),
        "path_points": {"min": minimum, "max": maximum},
        "all_routes_reach_end": END in reachable,
        "routing": {qid: {opt: {"target": target, "remaining_points": list(bounds[target])}
                          for opt, target in routes.items()} for qid, routes in edges.items()},
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("plan", type=Path)
    parameters = parser.parse_args()
    try:
        print(json.dumps(check(read_plan(parameters.plan)), indent=2))
    except (OSError, ValueError) as error:
        parser.exit(2, f"Plan check failed: {error}\n")


if __name__ == "__main__":
    main()

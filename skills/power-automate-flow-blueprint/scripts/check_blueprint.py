"""Check the structure of an offline Power Automate cloud-flow blueprint."""
import argparse
import json
import re
from pathlib import Path

IDENTIFIER = re.compile(r"[A-Za-z][A-Za-z0-9_]{0,79}\Z")
ACTION_SELECTOR = re.compile(r"\b(?:outputs|body|actions|items|result)\s*\(\s*'([A-Za-z0-9_]+)'\s*\)")
FIELD_SELECTOR = re.compile(r"\btriggerBody\(\)\s*\?\[\s*'([^']+)'\s*\]")
STEP_TYPES = {"compose", "condition", "scope", "read", "write", "terminate"}
RUN_STATES = {"Succeeded", "Failed", "TimedOut", "Skipped"}
REQUIRED_SCENARIOS = {"normal", "invalid", "duplicate", "failure"}


def need(condition, message):
    if not condition:
        raise ValueError(message)


def nonblank(value):
    return isinstance(value, str) and bool(value.strip())


def identifier(value):
    return nonblank(value) and bool(IDENTIFIER.fullmatch(value))


def unique_map(pairs):
    values = dict(pairs)
    need(len(values) == len(pairs), "JSON contains a duplicate key")
    return values


def read_json(path):
    with path.open("rb") as handle:
        raw = handle.read(262145)
    need(len(raw) <= 262144, "Blueprint exceeds 256 KiB")
    return json.loads(raw, object_pairs_hook=unique_map)


def check_group(step, preceding, step_id):
    parent = step.get("parent")
    branch = step.get("branch")
    if parent is None:
        need(branch is None, f"{step_id}: a branch requires a parent condition")
        return
    need(identifier(parent) and parent in preceding, f"{step_id}: missing or later parent")
    kind = preceding[parent]["kind"]
    if kind == "scope":
        need(branch is None, f"{step_id}: scope children have no yes or no branch")
    else:
        need(kind == "condition" and branch in ("yes", "no"), f"{step_id}: use a yes or no child of a condition")


def check_run_after(step, preceding, step_id):
    dependencies = step.get("run_after", {})
    need(isinstance(dependencies, dict), f"{step_id}: run_after must be an object")
    siblings = (step.get("parent"), step.get("branch"))
    for previous_id, states in dependencies.items():
        need(previous_id in preceding, f"{step_id}: run-after action is unknown or later")
        previous = preceding[previous_id]
        need((previous.get("parent"), previous.get("branch")) == siblings,
             f"{step_id}: run-after must target a sibling action")
        need(isinstance(states, list) and bool(states)
             and all(isinstance(state, str) and state in RUN_STATES for state in states)
             and len(set(states)) == len(states),
             f"{step_id}: unsupported run-after status")


def check_expression(step_id, expression, preceding, fields):
    need(nonblank(expression) and "\n" not in expression and "\r" not in expression and len(expression) <= 4096,
         f"{step_id}: expressions must be single-line text")
    quoted = False
    depth = 0
    for character in expression:
        if character == "'":
            quoted = not quoted  # doubled apostrophes toggle twice, preserving the state
        elif not quoted:
            if character == "(":
                depth += 1
            if character == ")":
                depth -= 1
                need(depth >= 0, f"{step_id}: unmatched expression parenthesis")
    need(not quoted and depth == 0, f"{step_id}: unmatched expression quote or parenthesis")
    for selected in ACTION_SELECTOR.findall(expression):
        need(selected in preceding, f"{step_id}: expression references unknown or later action {selected}")
    for selected in FIELD_SELECTOR.findall(expression):
        need(selected in fields, f"{step_id}: unknown trigger field {selected}")


def check(plan):
    need(isinstance(plan, dict) and nonblank(plan.get("title")), "Provide a blueprint object with title")
    fields = plan.get("trigger_fields")
    need(isinstance(fields, list) and all(nonblank(field) for field in fields) and len(set(fields)) == len(fields),
         "Provide exact known trigger fields without duplicates")
    steps = plan.get("steps")
    need(isinstance(steps, list) and 1 <= len(steps) <= 200, "Supply 1–200 build steps")
    preceding = {}
    expression_count = 0
    for step in steps:
        need(isinstance(step, dict) and identifier(step.get("id")), "Each step must have a valid action ID")
        step_id = step["id"]
        need(step_id not in preceding, f"{step_id}: duplicate")
        need(isinstance(step.get("kind"), str) and step["kind"] in STEP_TYPES
             and nonblank(step.get("action")) and nonblank(step.get("detail")), f"{step_id}: missing action shape")
        check_group(step, preceding, step_id)
        check_run_after(step, preceding, step_id)
        expressions = step.get("expressions", {})
        need(isinstance(expressions, dict), f"{step_id}: provide named expression cards")
        for place, expression in expressions.items():
            need(nonblank(place), f"{step_id}: name each expression insertion location")
            check_expression(step_id, expression, preceding, fields)
        expression_count += len(expressions)
        preceding[step_id] = step
    cases = plan.get("tests")
    need(isinstance(cases, list) and bool(cases), "Include a test matrix")
    states = set()
    for case in cases:
        need(isinstance(case, dict) and all(nonblank(case.get(field))
             for field in ("name", "scenario", "input", "expected")), "Each test needs name, scenario, input, and expected")
        states.add(case["scenario"])
    need(REQUIRED_SCENARIOS <= states, "Add normal, invalid, duplicate, and failure test cases")
    return {"check": "Blueprint structure only", "steps": len(steps), "expressions": expression_count,
            "tests": len(cases), "covered_scenarios": sorted(states)}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("blueprint", type=Path)
    parameters = parser.parse_args()
    try:
        print(json.dumps(check(read_json(parameters.blueprint)), indent=2))
    except (OSError, ValueError) as error:
        parser.exit(2, f"Blueprint check failed: {error}\n")


if __name__ == "__main__":
    main()

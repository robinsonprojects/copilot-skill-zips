"""Validate one local SOP graph, then print Mermaid and its text equivalent."""
import argparse
import html
import json
import re
from collections import defaultdict
from pathlib import Path


TERMINALS = {"end", "unresolved"}
SHAPES = {
    "start": ('(["', '"])'),
    "action": ('["', '"]'),
    "decision": ('{"', '"}'),
    "end": ('(["', '"])'),
    "unresolved": ('["', '"]'),
}
NODE_ID = re.compile(r"[a-z][a-z0-9_]{0,39}")
DIRECTION = {"TD", "LR"}


def plain(value, field, *, optional=False):
    if not isinstance(value, str) or any(not p.isprintable() for p in value):
        raise ValueError(f"{field} must be a single line of text.")
    value = value.strip()
    if len(value) > 240 or (not value and not optional):
        raise ValueError(f"{field} must be supplied and be at most 240 characters.")
    return value


def traverse(origin, links):
    seen = set()
    pending = list(origin)
    while pending:
        node = pending.pop()
        if node not in seen:
            seen.add(node)
            pending.extend(links[node])
    return seen


def parse(data):
    if not isinstance(data, dict):
        raise ValueError("Expected a JSON object.")
    title = plain(data.get("title"), "title")
    source = plain(data.get("source"), "source")
    direction = plain(data.get("direction", "TD"), "direction")
    if direction not in DIRECTION:
        raise ValueError("direction must be TD or LR.")
    rows, paths = data.get("nodes"), data.get("edges")
    if not isinstance(rows, list) or not 2 <= len(rows) <= 100:
        raise ValueError("Supply a list of 2 to 100 nodes.")
    if not isinstance(paths, list) or not 1 <= len(paths) <= 400:
        raise ValueError("Supply a list of 1 to 400 transitions.")

    nodes = {}
    for index, row in enumerate(rows, 1):
        if not isinstance(row, dict):
            raise ValueError(f"Node {index} must be an object.")
        node_id = plain(row.get("id"), f"Node {index} id")
        kind = plain(row.get("kind"), f"Node {index} kind")
        label = plain(row.get("label"), f"Node {index} label")
        role = plain(row.get("role"), f"Node {index} role")
        locator = plain(row.get("locator"), f"Node {index} locator")
        if not NODE_ID.fullmatch(node_id) or node_id in nodes:
            raise ValueError(f"Node {index} id must be unique, lowercase, and safe.")
        if kind not in SHAPES:
            raise ValueError(f"Node {index} has an unknown kind.")
        nodes[node_id] = (kind, label, role, locator)

    starts = [node_id for node_id, node in nodes.items() if node[0] == "start"]
    endings = {node_id for node_id, node in nodes.items() if node[0] in TERMINALS}
    if len(starts) != 1 or not endings:
        raise ValueError("Supply exactly one start and at least one end or unresolved exit.")
    start = starts[0]
    edges = defaultdict(list)
    forward, reverse = defaultdict(list), defaultdict(list)
    for index, row in enumerate(paths, 1):
        if not isinstance(row, dict):
            raise ValueError(f"Transition {index} must be an object.")
        begin, finish = (plain(row.get(field), f"Transition {index} {field}") for field in ("from", "to"))
        label = plain(row.get("label"), f"Transition {index} label", optional=True)
        locator = plain(row.get("locator"), f"Transition {index} locator")
        if begin not in nodes or finish not in nodes:
            raise ValueError(f"Transition {index} names an unknown node.")
        if begin in endings or finish == start:
            raise ValueError(f"Transition {index} leaves an ending or returns to the start.")
        edges[begin].append((finish, label, locator))
        forward[begin].append(finish)
        reverse[finish].append(begin)
    for node_id, (kind, *_rest) in nodes.items():
        outgoing = edges[node_id]
        if kind == "decision":
            names = {label.casefold() for _finish, label, _loc in outgoing}
            if len(outgoing) < 2 or len(names) != len(outgoing) or "" in names:
                raise ValueError(f"Decision {node_id} needs distinct outcome labels.")
        elif kind not in TERMINALS and len(outgoing) != 1:
            raise ValueError(f"Step {node_id} needs exactly one outgoing transition.")
    if outside := set(nodes) - traverse([start], forward):
        raise ValueError(f"Unreachable nodes: {', '.join(sorted(outside))}.")
    if trapped := set(nodes) - traverse(endings, reverse):
        raise ValueError(f"These nodes cannot reach an ending: {', '.join(sorted(trapped))}.")
    return title, source, direction, nodes, edges


def mermaid(text):
    # Mermaid decimal entities keep labels literal in nodes and edge labels.
    return "".join(f"#{ord(char)};" if char in '#"<>|&[]{}\\`%;' else char for char in text)


def markdown(text):
    return re.sub(r"([\\`*_\[\]|])", r"\\\1", html.escape(text, quote=False))


def output(title, source, direction, nodes, edges):
    lines = [f"# {markdown(title)}", "", f"Source: {markdown(source)}", "",
             "```mermaid", f"flowchart {direction}"]
    for node_id, (kind, label, role, _locator) in nodes.items():
        left, right = SHAPES[kind]
        prefix = "Unresolved: " if kind == "unresolved" else ""
        lines.append(f"    n_{node_id}{left}{mermaid(prefix + role + ': ' + label)}{right}")
    for begin, outgoing in edges.items():
        for finish, label, _locator in outgoing:
            link = f"|{mermaid(label)}|" if label else ""
            lines.append(f"    n_{begin} -->{link} n_{finish}")
    lines.extend(["```", "", "## Numbered steps and paths", ""])
    numbers = {node_id: index for index, node_id in enumerate(nodes, 1)}
    for node_id, (kind, label, role, locator) in nodes.items():
        lines.append(f"{numbers[node_id]}. {markdown(role)} — {markdown(label)} ({kind}; {markdown(locator)}).")
        for finish, outcome, _locator in edges[node_id]:
            transition = markdown(outcome + " → ") if outcome else ""
            lines.append(f"   - {transition}Step {numbers[finish]}.")
    lines.extend(["", "## Source crosswalk", "",
                  "| Node or transition | Label | Source locator |", "| --- | --- | --- |"])
    for node_id, (_kind, label, _role, locator) in nodes.items():
        lines.append(f"| {node_id} | {markdown(label)} | {markdown(locator)} |")
    for begin, outgoing in edges.items():
        for finish, label, locator in outgoing:
            lines.append(f"| {begin} → {finish} | {markdown(label) or 'Next step'} | {markdown(locator)} |")
    return "\n".join(lines)


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("graph", type=Path, help="User-selected local JSON file")
    args = cli.parse_args()
    try:
        if args.graph.stat().st_size > 512_000:
            raise ValueError("Use a JSON graph smaller than 512 KB.")
        graph = json.loads(args.graph.read_text(encoding="utf-8"))
        print(output(*parse(graph)))
    except (OSError, ValueError) as error:
        cli.exit(2, f"Invalid SOP graph: {error}\n")


if __name__ == "__main__":
    main()

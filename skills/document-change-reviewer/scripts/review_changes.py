#!/usr/bin/env python3
"""Compare the supplied procedure versions and write a Markdown review."""
from __future__ import annotations

import argparse
import re
from collections import Counter
from dataclasses import dataclass, field
from difflib import SequenceMatcher
from html import escape
from pathlib import Path
from xml.etree import ElementTree
from zipfile import BadZipFile, ZipFile


HEADING = re.compile(r"^ {0,3}(#{1,6})[ \t]+(.+?)\s*$")
FENCE = re.compile(r"^ {0,3}(`{3,}|~{3,})(.*)$")
WORD_NAMESPACE = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
TEXT_SUFFIXES = {".md", ".markdown", ".txt"}
REVISION_TAGS = {
    "ins", "del", "moveFrom", "moveTo", "pPrChange", "rPrChange",
    "tblPrChange", "tblGridChange", "trPrChange", "tcPrChange",
    "sectPrChange", "numberingChange", "cellIns", "cellDel", "cellMerge",
}


@dataclass(frozen=True)
class Block:
    kind: str
    parts: tuple[str, ...]
    location: str

    @property
    def value(self):
        return self.kind, self.parts

    @property
    def label(self):
        return " ⎮ ".join(self.parts)


@dataclass
class Section:
    path: tuple[str, ...]
    heading_location: str = ""
    blocks: list[Block] = field(default_factory=list)

    @property
    def values(self):
        return tuple(block.value for block in self.blocks)

    def location(self, blocks=()):
        label = " › ".join(self.path) or "Unheaded text"
        if blocks:
            start = blocks[0].location
            end = blocks[-1].location
            position = start if start == end else f"{start} to {end}"
        else:
            position = self.heading_location
        return f"{label} · {position}" if position else label


@dataclass
class Change:
    kind: str
    earlier_reference: str = ""
    revised_reference: str = ""
    earlier_text: str = ""
    revised_text: str = ""
    question: str = ""


def collect_sections(entries):
    sections = [Section(())]
    headings = []
    for level, block in entries:
        if level:
            headings = [(rank, label) for rank, label in headings if rank < level]
            headings.append((level, block.label))
            sections.append(Section(tuple(label for _, label in headings), block.location))
        elif any(part.strip() for part in block.parts):
            sections[-1].blocks.append(block)
    return [section for section in sections if section.path or section.blocks]


def text_entries(path):
    open_fence = ""
    for number, line in enumerate(path.read_text(encoding="utf-8-sig").splitlines(), 1):
        location = f"line {number}"
        fence = FENCE.fullmatch(line)
        if open_fence:
            if fence and fence[1].startswith(open_fence) and not fence[2].strip():
                open_fence = ""
        elif fence:
            open_fence = fence[1]
        else:
            match = HEADING.fullmatch(line)
            if match:
                label = re.sub(r"[ \t]+#+$", "", match[2]).strip()
                yield len(match[1]), Block("heading", (label,), location)
                continue
        yield 0, Block("text", (line,), location)


def word_tag(name):
    return WORD_NAMESPACE + name


def word_value(node, name):
    item = node.find(word_tag(name)) if node is not None else None
    return item.get(word_tag("val")) if item is not None else None


def hidden(properties):
    if properties is None:
        return False
    for name in ("vanish", "webHidden", "specVanish"):
        item = properties.find(word_tag(name))
        if item is not None and item.get(word_tag("val"), "true") not in {"0", "false", "off"}:
            return True
    return False


class WordReader:
    def __init__(self, styles):
        self.styles = {
            style.get(word_tag("styleId")): style
            for style in styles.findall(word_tag("style"))
            if style.get(word_tag("styleId"))
        }
        defaults = "/".join(map(word_tag, ("docDefaults", "rPrDefault", "rPr")))
        self.hide_default_runs = hidden(styles.find(defaults))
        self.field_depth = 0

    def style_chain(self, style_id):
        visited = set()
        while style_id in self.styles and style_id not in visited:
            visited.add(style_id)
            style = self.styles[style_id]
            yield style_id, style
            style_id = word_value(style, "basedOn")

    def heading_level(self, properties):
        outline = word_value(properties, "outlineLvl")
        if outline is not None:
            return int(outline) + 1 if outline.isdigit() and int(outline) < 9 else 0
        for style_id, style in self.style_chain(word_value(properties, "pStyle")):
            outline = word_value(style.find(word_tag("pPr")), "outlineLvl")
            if outline is not None:
                return int(outline) + 1 if outline.isdigit() and int(outline) < 9 else 0
            match = re.fullmatch(r"Heading([1-9])", style_id)
            if match:
                return int(match[1])
        return 0

    def style_hides_runs(self, style_id):
        return any(hidden(style.find(word_tag("rPr"))) for _, style in self.style_chain(style_id))

    def paragraph_text(self, paragraph):
        paragraph_properties = paragraph.find(word_tag("pPr"))
        paragraph_hidden = self.hide_default_runs or self.style_hides_runs(
            word_value(paragraph_properties, "pStyle")
        )
        runs = (
            run for child in paragraph for run in
            (list(child) if child.tag == word_tag("hyperlink") else [child])
            if run.tag == word_tag("r")
        )
        parts = []
        for run in runs:
            props = run.find(word_tag("rPr"))
            run_hidden = paragraph_hidden or hidden(props) or self.style_hides_runs(
                word_value(props, "rStyle")
            )
            for item in run:
                if item.tag == word_tag("fldChar"):
                    field_type = item.get(word_tag("fldCharType"))
                    if field_type == "begin":
                        self.field_depth += 1
                    elif field_type == "end":
                        self.field_depth = max(self.field_depth - 1, 0)
                elif not run_hidden and self.field_depth == 0:
                    if item.tag == word_tag("t"):
                        parts.append(item.text or "")
                    elif item.tag == word_tag("tab"):
                        parts.append("\t")
                    elif item.tag in {word_tag("br"), word_tag("cr")}:
                        parts.append("\n")
        return "".join(parts)

    def body_entries(self, body):
        paragraph_number = 0
        table_number = 0
        for item in body:
            if item.tag == word_tag("p"):
                paragraph_number += 1
                label = self.paragraph_text(item)
                level = self.heading_level(item.find(word_tag("pPr"))) if label.strip() else 0
                yield level, Block("text", (label,), f"paragraph {paragraph_number}")
            elif item.tag == word_tag("tbl"):
                table_number += 1
                for row_number, row in enumerate(item.findall(word_tag("tr")), 1):
                    cells = (
                        "\n".join(self.paragraph_text(paragraph)
                                  for paragraph in cell.findall(word_tag("p")))
                        for cell in row.findall(word_tag("tc"))
                    )
                    yield 0, Block("table row", tuple(cells), f"table {table_number}, row {row_number}")


def word_entries(path):
    with ZipFile(path) as package:
        document = ElementTree.fromstring(package.read("word/document.xml"))
        if "word/styles.xml" in package.namelist():
            styles = ElementTree.fromstring(package.read("word/styles.xml"))
        else:
            styles = ElementTree.Element(word_tag("styles"))
    body = document.find(word_tag("body"))
    if body is None:
        raise ValueError("the Word file has no readable main document body")
    revision_tags = {word_tag(name) for name in REVISION_TAGS}
    if any(item.tag in revision_tags for item in body.iter()):
        raise ValueError("the Word file contains tracked changes. Supply a resolved copy or text export")
    yield from WordReader(styles).body_entries(body)


def read_sections(path):
    try:
        suffix = path.suffix.lower()
        if suffix in TEXT_SUFFIXES:
            sections = collect_sections(text_entries(path))
        elif suffix == ".docx":
            sections = collect_sections(word_entries(path))
        else:
            raise ValueError("use a UTF-8 .md, .markdown, .txt, or a readable .docx file")
        if not sections:
            raise ValueError("no comparable text was found")
        return sections
    except (OSError, ValueError, BadZipFile, ElementTree.ParseError, KeyError, RuntimeError) as error:
        raise ValueError(f"{path.name}: {error}") from error


def block_text(blocks):
    return "\n".join(block.label for block in blocks)


def whole_text(section):
    return "\n".join(part for part in (
        section.path[-1] if section.path else "",
        block_text(section.blocks),
    ) if part)


def changes_in_section(earlier, revised):
    matcher = SequenceMatcher(None, earlier.values, revised.values, autojunk=False)
    labels = {"replace": "Edited", "insert": "Added", "delete": "Removed"}
    for operation, old_from, old_to, new_from, new_to in matcher.get_opcodes():
        if operation == "equal":
            continue
        old_blocks = earlier.blocks[old_from:old_to]
        new_blocks = revised.blocks[new_from:new_to]
        yield Change(
            labels[operation],
            earlier.location(old_blocks),
            revised.location(new_blocks),
            block_text(old_blocks),
            block_text(new_blocks),
        )


def counterpart_locations(section, opposing_sections):
    if not section.blocks:
        return []
    return [item.location(item.blocks) for item in opposing_sections if item.values == section.values]


def has_repeated_heading(path, earlier_count, revised_count):
    return any(earlier_count[path[:depth]] > 1 or revised_count[path[:depth]] > 1
               for depth in range(1, len(path) + 1))


def unpaired_change(section, opposing_sections, comes_from_earlier, ambiguous):
    candidates = counterpart_locations(section, opposing_sections)
    label = "Needs matching" if ambiguous or candidates else (
        "Section removed" if comes_from_earlier else "Section added"
    )
    question = ""
    if ambiguous:
        question = "Which occurrence under the repeated heading corresponds across the two versions?"
    elif len(candidates) == 1:
        question = f"Does this correspond to {candidates[0]}, or is it a separate section?"
    elif candidates:
        question = "Several unpaired sections contain this wording. Which occurrence corresponds?"
    source = section.location()
    if comes_from_earlier:
        return Change(label, source, "", whole_text(section), "", question)
    return Change(label, "", source, "", whole_text(section), question)


def compare(earlier, revised):
    if [(item.path, item.values) for item in earlier] == [
        (item.path, item.values) for item in revised
    ]:
        return []

    earlier_count = Counter(item.path for item in earlier)
    revised_count = Counter(item.path for item in revised)
    matched = {
        path for path in earlier_count
        if earlier_count[path] == revised_count[path] == 1
        and not has_repeated_heading(path, earlier_count, revised_count)
    }
    earlier_by_path = {item.path: item for item in earlier if item.path in matched}
    earlier_unpaired = [item for item in earlier if item.path not in matched]
    revised_unpaired = [item for item in revised if item.path not in matched]
    earlier_order = [item.path for item in earlier if item.path in matched]
    revised_order = [item.path for item in revised if item.path in matched]
    reorder_matcher = SequenceMatcher(None, earlier_order, revised_order, autojunk=False)
    preserved_order = {
        path for block in reorder_matcher.get_matching_blocks()
        for path in revised_order[block.b:block.b + block.size]
    }

    changes = []
    for current in revised:
        if current.path in matched:
            prior = earlier_by_path[current.path]
            if current.path not in preserved_order:
                changes.append(Change(
                    "Section reordered", prior.location(), current.location(),
                    current.path[-1], current.path[-1],
                    "Does the new section order change when staff should perform this step?",
                ))
            changes.extend(changes_in_section(prior, current))
        else:
            ambiguous = has_repeated_heading(current.path, earlier_count, revised_count)
            changes.append(unpaired_change(current, earlier_unpaired, False, ambiguous))
    for prior in earlier_unpaired:
        ambiguous = has_repeated_heading(prior.path, earlier_count, revised_count)
        changes.append(unpaired_change(prior, revised_unpaired, True, ambiguous))
    return changes


TIME_WORDS = re.compile(
    r"\b(?:before|after|within|until|noon|midnight|minutes?|hours?|days?|weeks?|"
    r"Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|daily)\b", re.I
)
OWNER_WORDS = re.compile(
    r"\b(?:owners?|requesters?|coordinators?|managers?|supervisors?|approvers?|"
    r"approv\w*|authoriz\w*|responsib\w*)\b", re.I
)
RECORD_WORDS = re.compile(r"\b(?:forms?|log|record\w*|templates?|inbox|register)\b", re.I)
EXCEPTION_WORDS = re.compile(r"\b(?:unless|except\w*|waiver|otherwise)\b", re.I)


def reviewer_question(change):
    if change.question:
        return change.question
    if change.kind in {"Removed", "Section removed"}:
        return "Where, if anywhere, should staff follow the removed direction after this revision?"

    evidence = f"{change.earlier_text}\n{change.revised_text}"
    has_timing = TIME_WORDS.search(evidence)
    has_owner = OWNER_WORDS.search(evidence)
    if has_timing and re.search(r"\bnotif(?:y|ies|ied|ication)\b", evidence, re.I):
        return "Who receives the notification, and what starts the reporting deadline?"
    if has_timing and has_owner:
        return "Who owns this step, when does its timing start, and who covers absences?"
    if has_timing:
        return "What starts the stated time window, and how should staff handle missed deadlines?"
    if has_owner:
        return "Who is responsible for this step, and how should staff confirm the handoff?"
    if EXCEPTION_WORDS.search(evidence):
        return "Which cases qualify for this exception, and how should staff document it?"
    if RECORD_WORDS.search(evidence):
        return "Which record or form should staff use, and does its guidance need updating?"
    return "When should staff start following this direction, and which related instructions need updating?"


def markdown_cell(value):
    if not value:
        return "—"
    # Escape source markup so quotes stay inside the table as plain text.
    value = escape(value, quote=False).replace("\\", "\\\\")
    escaped = re.sub(r"([|`*_[\]~])", r"\\\1", value)
    return escaped.replace("\t", " ⇥ ").replace("\n", "<br>")


def input_coverage(path, sections):
    file_name = markdown_cell(path.name)
    block_count = sum(len(section.blocks) for section in sections)
    headings = sum(bool(section.path) for section in sections)
    coverage = "body paragraphs and simple table rows" if path.suffix.lower() == ".docx" else "nonblank source lines"
    return f"- **{file_name}** · {coverage} · {headings} headings, {block_count} content blocks"


def render(earlier_path, revised_path, earlier, revised, changes):
    report = [
        "# Procedure change review", "", "## Comparison scope", "",
        "**Earlier version**", "", input_coverage(earlier_path, earlier), "",
        "**Revised version**", "", input_coverage(revised_path, revised), "",
        "The comparison covers readable text in the supplied files. Blank lines and visual layout are outside scope.",
    ]
    if ".docx" in {earlier_path.suffix.lower(), revised_path.suffix.lower()}:
        report.extend([
            "",
            "Word coverage excludes hidden runs, headers, footers, notes, annotations, generated fields and list labels, "
            "hyperlink destinations, nested tables, content controls, and embedded or image text.",
        ])
    report.extend(["", "## Change table", ""])
    if not changes:
        report.append("No changes found in the compared headings or text blocks.")
    else:
        report.extend([
            "| ID | Change | Earlier reference | Revised reference | Earlier wording | Revised wording |",
            "|---|---|---|---|---|---|",
        ])
        for number, change in enumerate(changes, 1):
            cells = (f"C{number:02}", change.kind, change.earlier_reference,
                     change.revised_reference, change.earlier_text, change.revised_text)
            report.append("| " + " | ".join(map(markdown_cell, cells)) + " |")
        if any(change.kind in {"Section added", "Section removed", "Needs matching"} for change in changes):
            report.extend([
                "",
                "Section additions and removals indicate an unmatched heading path in the supplied versions. "
                "Confirm whether any correspond to renamed, renumbered, or relocated sections.",
            ])
        report.extend(["", "## Reviewer questions", ""])
        for number, change in enumerate(changes, 1):
            report.append(f"- **C{number:02}** {markdown_cell(reviewer_question(change))}")
    return "\n".join(report) + "\n"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("earlier", type=Path, help="earlier version")
    parser.add_argument("revised", type=Path, help="revised version")
    parser.add_argument("--output", "-o", type=Path, help="write to a new file instead of stdout")
    args = parser.parse_args()
    try:
        earlier = read_sections(args.earlier)
        revised = read_sections(args.revised)
        report = render(args.earlier, args.revised, earlier, revised, compare(earlier, revised))
        if args.output:
            with args.output.open("x", encoding="utf-8") as output:
                output.write(report)
        else:
            print(report, end="")
    except (OSError, ValueError) as error:
        parser.exit(2, f"Comparison failed: {error}\n")


if __name__ == "__main__":
    main()

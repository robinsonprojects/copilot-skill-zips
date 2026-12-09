"""Validate the local, structured design brief consumed by the prompt builder."""

import json
import re
import unicodedata

MAX_BRIEF_BYTES = 160_000
IDENTIFIER = re.compile(r"[a-z][a-z0-9]*(?:-[a-z0-9]+)*")
ELEMENT_KINDS = ("table", "chart", "diagram", "checklist", "template", "conditional-interaction")
SOURCE_ACCESS = ("available", "attach", "unavailable")
SOURCE_AUTHORITY = ("governing", "reference", "draft", "conflicting", "unknown")
RULE_STATES = ("confirmed", "proposed", "unresolved")


class BriefError(ValueError):
    """A brief cannot be used as supplied."""


def object_keys(value, required, label, optional=()):
    if not isinstance(value, dict):
        raise BriefError(f"{label} must be an object.")
    for key in required:
        if key not in value:
            raise BriefError(f"{label} is missing {key}.")
    if set(value).difference(required, optional):
        raise BriefError(f"{label} contains an unsupported property.")


def text(value, label):
    if not isinstance(value, str) or not value.strip() or len(value) > 1600:
        raise BriefError(f"{label} must be nonempty text of at most 1,600 characters.")
    if any(unicodedata.category(char) in {"Cc", "Cf", "Cs", "Zl", "Zp"} for char in value):
        raise BriefError(f"{label} must be on one line and contain no control characters.")


def choice(value, choices, label):
    if value not in choices:
        raise BriefError(f"{label} must be one of: {', '.join(choices)}.")


def items(value, label, minimum=0, maximum=24):
    if not isinstance(value, list) or not minimum <= len(value) <= maximum:
        raise BriefError(f"{label} must be a list with {minimum} to {maximum} items.")
    return value


def text_items(value, label, minimum=0):
    for index, item in enumerate(items(value, label, minimum), start=1):
        text(item, f"{label} item {index}")


def add_id(record, index, label):
    name = record["id"]
    if not isinstance(name, str) or len(name) > 64 or not IDENTIFIER.fullmatch(name):
        raise BriefError(f"{label}.id must use lowercase letters, digits and internal hyphens.")
    if name in index:
        raise BriefError(f"{label}.id is duplicated.")
    index[name] = record


def check_refs(values, index, label):
    text_items(values, label)
    if len(set(values)) != len(values) or any(name not in index for name in values):
        raise BriefError(f"{label} contains a duplicate or unknown ID.")


def check_sources(brief):
    source_index = {}
    for index, source in enumerate(items(brief["sources"], "sources"), start=1):
        label = f"sources[{index}]"
        object_keys(source, ("id", "title", "access", "authority", "locator", "fit"), label)
        add_id(source, source_index, label)
        choice(source["access"], SOURCE_ACCESS, f"{label}.access")
        choice(source["authority"], SOURCE_AUTHORITY, f"{label}.authority")
        for key in ("title", "locator", "fit"):
            text(source[key], f"{label}.{key}")
    return source_index


def check_interaction(spec, label):
    status_keys = ("validation", "result", "incomplete", "no_result", "error", "reset")
    object_keys(spec, ("inputs", "flow", *status_keys), label)
    for key in ("inputs", "flow"):
        text_items(spec[key], f"{label}.{key}", minimum=1)
    for key in status_keys:
        text(spec[key], f"{label}.{key}")


def check_elements(brief):
    element_index = {}
    for index, element in enumerate(items(brief["elements"], "elements"), start=1):
        label = f"elements[{index}]"
        object_keys(element, ("id", "kind", "task", "design", "fallback"), label, ("interaction",))
        add_id(element, element_index, label)
        choice(element["kind"], ELEMENT_KINDS, f"{label}.kind")
        for key in ("task", "design", "fallback"):
            text(element[key], f"{label}.{key}")
        if element["kind"] == "conditional-interaction":
            check_interaction(element.get("interaction"), f"{label}.interaction")
        elif "interaction" in element:
            raise BriefError(f"{label} must use conditional-interaction to define custom controls.")
    return element_index


def check_sections(brief, source_index, element_index):
    used_elements = set()
    headings = set()
    for index, section in enumerate(items(brief["sections"], "sections", 1, 14), start=1):
        label = f"sections[{index}]"
        object_keys(section, ("heading", "job", "content", "sources", "elements"), label)
        text(section["heading"], f"{label}.heading")
        text(section["job"], f"{label}.job")
        heading = section["heading"].strip().casefold()
        if heading in headings:
            raise BriefError(f"{label}.heading is duplicated.")
        headings.add(heading)
        text_items(section["content"], f"{label}.content", minimum=1)
        check_refs(section["sources"], source_index, f"{label}.sources")
        check_refs(section["elements"], element_index, f"{label}.elements")
        if used_elements.intersection(section["elements"]):
            raise BriefError(f"{label} places an element already used by a different section.")
        used_elements.update(section["elements"])
    if used_elements != set(element_index):
        raise BriefError("Place each declared element in exactly one section.")


def check_rules(brief, source_index):
    rule_index = {}
    for index, rule in enumerate(items(brief["rules"], "rules"), start=1):
        label = f"rules[{index}]"
        object_keys(rule, ("id", "status", "statement", "sources"), label)
        add_id(rule, rule_index, label)
        choice(rule["status"], RULE_STATES, f"{label}.status")
        text(rule["statement"], f"{label}.statement")
        check_refs(rule["sources"], source_index, f"{label}.sources")
        if rule["status"] == "confirmed":
            sources = [source_index[name] for name in rule["sources"]]
            if not any(source["authority"] == "governing" and source["access"] != "unavailable" for source in sources):
                raise BriefError(f"{label} needs a named governing source that is available or intended for attachment.")
            if any(source["authority"] == "conflicting" for source in sources):
                raise BriefError(f"{label} cites a conflict. Mark the rule unresolved until it is reconciled.")


def check_risks(risks):
    object_keys(risks, ("sensitive", "high_impact", "production"), "risks", ("human_review",))
    for name in ("sensitive", "high_impact"):
        if type(risks[name]) is not bool:
            raise BriefError(f"risks.{name} must be true or false.")
    text_items(risks["production"], "risks.production")
    if risks["sensitive"] or risks["high_impact"] or "human_review" in risks:
        text(risks.get("human_review"), "risks.human_review")


def validate(brief):
    summary = ("title", "purpose", "audience", "outcome", "scope")
    object_keys(brief, (*summary, "sources", "sections", "elements", "rules", "assumptions",
                       "risks", "acceptance", "before_sending"), "brief")
    for key in summary:
        text(brief[key], key)
    source_index = check_sources(brief)
    element_index = check_elements(brief)
    check_sections(brief, source_index, element_index)
    check_rules(brief, source_index)
    check_risks(brief["risks"])
    text_items(brief["assumptions"], "assumptions")
    text_items(brief["before_sending"], "before_sending")
    for index, case in enumerate(items(brief["acceptance"], "acceptance", 2), start=1):
        label = f"acceptance[{index}]"
        object_keys(case, ("check", "expect"), label)
        text(case["check"], f"{label}.check")
        text(case["expect"], f"{label}.expect")
    return brief


def unique_properties(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise BriefError("JSON objects must have unique keys.")
        result[key] = value
    return result


def read_brief(path):
    if not path.is_file() or path.suffix.lower() != ".json":
        raise BriefError("Supply a local .json brief file.")
    with path.open("rb") as source:
        raw = source.read(MAX_BRIEF_BYTES + 1)
    if len(raw) > MAX_BRIEF_BYTES:
        raise BriefError("The brief exceeds the 160 KB local input limit.")
    try:
        brief = json.loads(raw.decode("utf-8"), object_pairs_hook=unique_properties)
    except (UnicodeError, json.JSONDecodeError, RecursionError) as error:
        raise BriefError("Supply an ordinary UTF-8 JSON object.") from error
    return validate(brief)

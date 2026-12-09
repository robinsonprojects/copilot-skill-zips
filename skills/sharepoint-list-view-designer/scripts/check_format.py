"""Check a read-only subset of SharePoint Online list formatting locally."""
import argparse
import json
import re
from pathlib import Path

SCHEMA = "https://developer.microsoft.com/json-schemas/sp/v2/"
NAME = re.compile(r"[A-Za-z_][A-Za-z0-9_]*\Z")
REF = re.compile(r"\[\$([A-Za-z_][A-Za-z0-9_]*)(?:\.([A-Za-z][A-Za-z0-9]*))?\]")
CURRENT = re.compile(r"@currentField(?:\.([A-Za-z][A-Za-z0-9]*))?\b")
FIELD_TYPES = {"text", "choice", "number", "date", "boolean", "person", "lookup"}
PROPERTIES = {"person": {"title"}, "lookup": {"lookupValue"}}
ELEMENTS = {"div", "span", "p", "strong", "em"}
STYLE = {"background-color", "border", "border-color", "border-radius", "color", "display", "font-size",
         "font-style", "font-weight", "line-height", "margin", "max-width", "min-width", "padding",
         "text-align", "white-space", "word-break", "overflow-wrap", "align-items", "flex-wrap", "gap"}
ATTRIBUTES = {"class", "title", "role", "aria-label"}
FORBIDDEN = re.compile(r"(?i)(?:https?://|(?:javascript|data|vbscript):|url\s*\(|<\s*script\b)")


def need(condition, message):
    if not condition:
        raise ValueError(message)


def unique_map(pairs):
    values = dict(pairs)
    need(len(values) == len(pairs), "JSON contains a duplicate key")
    return values


def read_json(path):
    with path.open("rb") as handle:
        raw = handle.read(262145)
    need(len(raw) <= 262144, "JSON exceeds 256 KiB")
    return json.loads(raw, object_pairs_hook=unique_map)


def manifest_fields(manifest):
    need(isinstance(manifest, dict), "Manifest must be an object")
    fields = manifest.get("fields")
    visible = manifest.get("visible")
    need(isinstance(fields, dict) and fields, "Supply a mapping of internal field names to types")
    need(all(NAME.fullmatch(name) and isinstance(kind, str) and kind in FIELD_TYPES
             for name, kind in fields.items()), "Manifest has invalid field name or unsupported type")
    need(isinstance(visible, list) and all(isinstance(name, str) and name in fields for name in visible),
         "Visible fields must be supplied and exist in the field map")
    need(len(set(visible)) == len(visible), "Visible fields contains duplicates")
    return fields, set(visible)


def display_value(value, context, active, references):
    fields, visible = context
    need(isinstance(value, str) and len(value) <= 8192 and not FORBIDDEN.search(value),
         "A display expression must be a text string without resource or executable URLs")
    matches = list(REF.finditer(value))
    need(value.count("[$") == len(matches), "A field token is malformed")
    for match in matches:
        field, property_name = match.groups()
        need(field in fields and field in visible, f"Field {field} is missing from the target view")
        if property_name:
            need(property_name in PROPERTIES.get(fields[field], set()),
                 f"Property {property_name} does not match {field}'s type")
        references.add(field)
    for match in CURRENT.finditer(value):
        property_name = match.group(1)
        need(active in fields and active in visible, "@currentField in this context has no visible field")
        if property_name:
            need(property_name in PROPERTIES.get(fields[active], set()), "Current field property does not match its type")
        references.add(active)


def element(value, context, active, references, depth=0):
    need(isinstance(value, dict) and depth <= 12, "Formatting element is invalid or too deeply nested")
    need(set(value) <= {"elmType", "txtContent", "attributes", "style", "children"},
         "Use only static display properties in this helper")
    need(isinstance(value.get("elmType"), str) and value["elmType"] in ELEMENTS,
         "Element is outside the static display set")
    if "txtContent" in value:
        display_value(value["txtContent"], context, active, references)
    for bucket, supported in (("attributes", ATTRIBUTES), ("style", STYLE)):
        mapping = value.get(bucket, {})
        need(isinstance(mapping, dict) and set(mapping) <= supported, f"Unsupported display {bucket}")
        for member in mapping.values():
            display_value(member, context, active, references)
    children = value.get("children", [])
    need(isinstance(children, list) and len(children) <= 60, "Children must be a list of up to 60")
    for child in children:
        element(child, context, active, references, depth + 1)


def check(manifest, formatting, kind, field=None):
    context = manifest_fields(manifest)
    _, visible = context
    need(isinstance(formatting, dict), "Formatting must be a JSON object")
    filename = "column-formatting.schema.json" if kind == "column" else "row-formatting.schema.json"
    need(formatting.get("$schema") == SCHEMA + filename, f"Use the v2 {filename} schema")
    content = {name: value for name, value in formatting.items() if name != "$schema"}
    references = set()
    if kind == "column":
        need(field in visible, "Choose a known visible target field for column formatting")
        element(content, context, field, references)
    else:
        need(field is None, "Views have no --field argument")
        options = {"additionalRowClass", "rowFormatter"}
        need(len(content) == 1 and set(content) <= options, "Choose one supported list view formatting property")
        if "additionalRowClass" in content:
            need("@currentField" not in str(content["additionalRowClass"]), "Use explicit field tokens in a view class")
            display_value(content["additionalRowClass"], context, None, references)
        else:
            element(content["rowFormatter"], context, "Title", references)
    return {
        "scope": "Static read-only subset",
        "kind": kind,
        "field": field,
        "referenced_fields": sorted(references),
        "rendering": "Preview the sample rows in the destination view."
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--manifest", required=True, type=Path)
    parser.add_argument("--format", required=True, type=Path)
    parser.add_argument("--kind", required=True, choices=("column", "view"))
    parser.add_argument("--field")
    parameters = parser.parse_args()
    try:
        print(json.dumps(check(read_json(parameters.manifest), read_json(parameters.format),
                               parameters.kind, parameters.field), indent=2))
    except (OSError, ValueError) as error:
        parser.exit(2, f"Formatting check failed: {error}\n")


if __name__ == "__main__":
    main()

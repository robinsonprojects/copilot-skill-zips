"""Validate a map configuration and assemble its offline HTML."""
import argparse
from collections import defaultdict
from datetime import date
import json
import math
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
ID = re.compile(r"[a-z0-9][a-z0-9._-]{0,99}")
STATUSES = {"verified", "corroborated", "inferred", "hypothesized", "disputed", "rejected"}
TOKENS = re.compile(r"\{\{(DATA|SCRIPT)\}\}")


def require(ok, message):
    if not ok:
        raise ValueError(message)


def fields(record, required, label, optional=()):
    require(isinstance(record, dict), f"{label} must be an object")
    missing = set(required) - record.keys()
    extra = record.keys() - set(required) - set(optional)
    require(not (missing or extra), f"{label}: missing {sorted(missing)}, unexpected {sorted(extra)}")


def text(value):
    return isinstance(value, str) and bool(value.strip())


def texts(record, names, label):
    for name in names:
        require(text(record[name]), f"{label}.{name} must be nonempty text")


def array(value, label):
    require(isinstance(value, list), f"{label} must be an array")
    return value


def known_date(value, label):
    try:
        valid = date.fromisoformat(value).isoformat() == value
    except ValueError:
        valid = False
    require(valid, f"{label} must be a real YYYY-MM-DD date")


def evidence(items, label):
    require(array(items, f"{label}.evidence"), f"{label} needs evidence")
    for item in items:
        names = ("source", "locator", "date", "origin", "excerpt")
        fields(item, names, f"{label} evidence", ("sha256",))
        texts(item, names, f"{label} evidence")
        if item["date"] != "Unknown":
            known_date(item["date"], f"{label} evidence date")
        if "sha256" in item:
            require(text(item["sha256"]) and re.fullmatch(r"[0-9a-f]{64}", item["sha256"]),
                    f"{label} evidence sha256 has invalid syntax")


def records(items, required_text, optional, label):
    indexed = {}
    for item in array(items, label):
        fields(item, (*required_text, "evidence"), label, optional)
        texts(item, required_text, label)
        key = item["id"]
        require(ID.fullmatch(key) and key not in indexed, f"{label}: invalid or duplicate ID {key!r}")
        evidence(item["evidence"], key)
        if "question" in item:
            texts(item, ("question",), key)
        if "review" in item:
            review = item["review"]
            names = ("by", "date", "decision", "note")
            fields(review, names, f"{key} review")
            texts(review, names, f"{key} review")
            known_date(review["date"], f"{key} review date")
            require(review["decision"] in {"approved", "declined"}, f"{key}: invalid review decision")
        indexed[key] = item
    return indexed


def check_ontology(config):
    snapshot, warnings = config["snapshot"], config["relationshipWarnings"]
    fields(snapshot, ("entities", "relationships"), "snapshot")
    entities = records(snapshot["entities"], ("id", "name", "type", "definition"),
                       ("aliases", "question", "review"), "entities")
    relationships = records(snapshot["relationships"],
                            ("id", "subject", "predicate", "object", "scope", "status", "reason"),
                            ("exclusive", "question", "review"), "relationships")
    require(isinstance(warnings, dict), "relationshipWarnings must be an object")
    for key, warning in warnings.items():
        require(key in relationships and text(warning), f"Invalid evidence warning for {key!r}")
    for key, entity in entities.items():
        if "aliases" in entity:
            require(all(map(text, array(entity["aliases"], f"{key}.aliases"))), f"{key}: invalid alias")
    exclusive = defaultdict(list)
    for key, rel in relationships.items():
        require(rel["subject"] in entities and rel["object"] in entities, f"{key}: missing endpoint")
        require(rel["status"] in STATUSES, f"{key}: unsupported status")
        require(type(rel.get("exclusive", False)) is bool, f"{key}: exclusive must be boolean")
        if rel["status"] == "corroborated":
            origins = {item["origin"].strip().casefold() for item in rel["evidence"]}
            require(len(origins - {"unknown"}) >= 2, f"{key}: corroboration needs two known origins")
        if rel.get("review", {}).get("decision") == "declined" or rel["status"] == "rejected":
            continue
        exclusive[(rel["subject"], rel["predicate"].strip().casefold(), rel["scope"].strip().casefold())].append(rel)
    for claims in exclusive.values():
        if any(rel.get("exclusive") for rel in claims) and len({rel["object"] for rel in claims}) > 1:
            for rel in claims:
                warning = "Competing claims in the supplied scope include an exclusive assertion. Review source authority."
                key = rel["id"]
                warnings[key] = f"{warnings[key]} {warning}" if key in warnings else warning


def number(value, low, high):
    return type(value) in {int, float} and low <= value <= high and math.isfinite(value)


def coordinates(point, label):
    require(isinstance(point, list) and len(point) == 2
            and number(point[0], -180, 180) and number(point[1], -90, 90),
            f"{label}: use [longitude, latitude] within geographic ranges")


def check_geography(config):
    items = records(config["locations"], ("id", "name", "category", "summary"),
                    ("coordinates", "unmappedReason"), "locations")
    for key, item in items.items():
        if "coordinates" in item:
            require("unmappedReason" not in item, f"{key}: mapped record also has unmappedReason")
            coordinates(item["coordinates"], key)
        else:
            require(text(item.get("unmappedReason")), f"{key}: add coordinates or an unmappedReason")
    for boundary in array(config.get("boundaries", []), "boundaries"):
        fields(boundary, ("name", "geometry", "evidence"), "boundary")
        texts(boundary, ("name",), "boundary")
        evidence(boundary["evidence"], boundary["name"])
        geometry = boundary["geometry"]
        fields(geometry, ("type", "coordinates"), "boundary geometry")
        require(geometry["type"] in ("Polygon", "MultiPolygon"), "Use Polygon or MultiPolygon boundaries")
        polygons = [geometry["coordinates"]] if geometry["type"] == "Polygon" else geometry["coordinates"]
        require(array(polygons, "boundary polygons"), "Boundary geometry is empty")
        for polygon in polygons:
            require(array(polygon, "polygon rings"), "A polygon requires at least one ring")
            for ring in polygon:
                require(len(array(ring, "ring")) >= 4 and ring[0] == ring[-1], "A polygon ring must close")
                for point in ring:
                    coordinates(point, "boundary vertex")


def check(config):
    require(isinstance(config, dict), "Use a JSON object")
    base = ("title", "scope", "coverage", "fictional", "mode")
    mode = config.get("mode")
    require(mode in ("ontology", "geography"), "mode must be ontology or geography")
    if mode == "ontology":
        fields(config, (*base, "snapshot", "relationshipWarnings"), "config")
        check_ontology(config)
    else:
        fields(config, (*base, "locations"), "config", ("boundaries",))
        check_geography(config)
    texts(config, ("title", "scope", "coverage"), "config")
    require(type(config["fictional"]) is bool, "fictional must be boolean")


def strict_object(pairs):
    result = dict(pairs)
    require(len(pairs) == len(result), "Invalid JSON: duplicate object key")
    return result


def build(config):
    assets = ROOT / "assets"
    template = (assets / "dashboard.html").read_text(encoding="utf-8")
    # The JSON is embedded as text in a script data block. '<' cannot open markup.
    payload = json.dumps(config, ensure_ascii=True, allow_nan=False, separators=(",", ":")).replace("<", "\\u003c")
    parts = {"DATA": payload, "SCRIPT": (assets / "dashboard.js").read_text(encoding="utf-8")}
    require(sorted(TOKENS.findall(template)) == sorted(parts), "Unexpected template tokens")
    return TOKENS.sub(lambda match: parts[match[1]], template)


def read_palette(value):
    """Only literal RGB values can reach the stylesheet."""
    if value == "default":
        return ()
    items = value.split(",")
    if not 1 <= len(items) <= 8 or any(not re.fullmatch(r"#[0-9a-fA-F]{6}", x) for x in items):
        raise argparse.ArgumentTypeError("Use default or 1-8 comma-separated #RRGGBB colors.")
    return tuple(items)


def apply_palette(page, colors):
    if not colors:
        return page

    def mix(color, target, percent):
        return "#" + "".join(f"{round((int(color[i:i+2],16)*(100-percent)+target*percent)/100):02x}"
                             for i in (1, 3, 5))

    def readable(color):
        # Keep strong colors intact. Shade lighter colors against white and pale tints.
        for step in range(0, 101, 2):
            shade = mix(color, 0, step)
            channels = [int(shade[i:i+2], 16)/255 for i in (1, 3, 5)]
            linear = [v/12.92 if v <= .04045 else ((v+.055)/1.055)**2.4 for v in channels]
            if sum(w*v for w, v in zip((.2126, .7152, .0722), linear)) <= .145:
                return shade

    strong = [readable(c) for c in colors]
    primary, secondary = strong[0], strong[1 % len(strong)]
    tint = mix(colors[0], 255, 94)
    deep = mix(primary, 0, 32)
    # Map only known styling roles in the first bundled stylesheet. Leave data,
    # executable scripts, vendor hashes, negative values and review warnings alone.
    roles = [
        (primary, "#00594f #056fca #154787"),
        (deep, "#112c46 #104c54"),
        (mix(secondary,0,32), "#135a53"),
        (tint, "#e0f3ee #eaf8f3 #e9f5f2"),
        (mix(colors[0],255,78), "#a9e5d7 #81bcf7"),
    ]
    replacements = {key: value for value, keys in roles for key in keys.split()}
    start = page.index("<style>") + len("<style>")
    end = page.index("</style>", start)
    css = re.sub(r"#[a-fA-F0-9]{6}\b", lambda m: replacements.get(m[0], m[0]), page[start:end])
    # Keep the exact primary color visible even when text needs a darker shade.
    stops = [f"{c} {100*i/len(colors):g}% {100*(i+1)/len(colors):g}%" for i,c in enumerate(colors)]
    stripe = colors[0] if len(colors) == 1 else "linear-gradient(90deg," + ",".join(stops) + ")"
    css += '\n@media screen{body::before{content:"";display:block;height:4px;background:' + stripe + '}}\n' 
    return page[:start] + css + page[end:]


# Only fixed selectors and validated CSS values reach the stylesheet.
DESIGN_TARGETS = {
    'page': ('body', ''),
    'title': ('h1', ''),
    'headings': ('h2', ''),
    'header': ('.hero-inner', ''),
    'layout': ('.workspace', 'split'),
    'panel': ('.panel', ''),
    'inspector': ('.inspector', ''),
    'filters': ('.toolbar', ''),
    'container': ('.frame', ''),
    'record': ('.record', ''),
    'legend': ('.legend', ''),
}


def design_css(paths):
    if not paths:
        return ""
    if len(paths) > 12:
        raise ValueError("Consolidate designs into at most 12 files.")
    limits = {"padding": (0, 80), "padding-block": (0, 80), "padding-inline": (0, 64),
              "gap": (0, 64), "border-radius": (0, 48), "font-size": (12, 80),
              "max-width": (320, 2400), "columns": (1, 6), "split": (20, 80)}
    options = {
        "box-shadow": {"none": "none", "soft": "0 4px 16px #00000014"},
        "font-family": {"system": "system-ui,sans-serif", "serif": "Georgia,serif",
                        "sans": "Arial,sans-serif", "mono": "Consolas,monospace"},
        "font-weight": {str(i): str(i) for i in range(400, 901, 100)},
        "text-align": {x: x for x in ("left", "center", "right", "start", "end")},
    }

    def unique(pairs):
        obj = {}
        for key, value in pairs:
            if key in obj:
                raise ValueError("Duplicate design key.")
            obj[key] = value
        return obj

    rules = {}
    for path in paths:
        if path.suffix.lower() != ".json" or path.is_symlink() or not path.is_file():
            raise ValueError("Use a regular JSON design file.")
        with path.open("rb") as stream:
            raw = stream.read(16385)
        if len(raw) > 16384:
            raise ValueError("Design file exceeds 16 KiB.")
        try:
            patch = json.loads(raw.decode("utf-8-sig"), object_pairs_hook=unique)
        except RecursionError as exc:
            raise ValueError("Design file is nested too deeply.") from exc
        if not isinstance(patch, dict):
            raise ValueError("Expected a design object.")
        for target, settings in patch.items():
            if target not in DESIGN_TARGETS or not isinstance(settings, dict):
                raise ValueError("Unknown design target or invalid settings.")
            selector, layout = DESIGN_TARGETS[target]
            for prop, value in settings.items():
                if prop not in limits and prop not in options:
                    raise ValueError("Unknown design property.")
                if prop in ("columns", "split") and prop != layout:
                    raise ValueError("Unsupported grid setting for " + target)
                key = target, prop
                rules.pop(key, None)
                if value is None:
                    continue
                if prop in limits:
                    low, high = limits[prop]
                    if type(value) is not int or not low <= value <= high:
                        raise ValueError(f"{prop} expects an integer from {low} to {high}.")
                    css = f"{prop}:{value}px"
                    if prop == "columns":
                        css = f"grid-template-columns:repeat({value},minmax(0,1fr))"
                    elif prop == "split":
                        css = f"grid-template-columns:minmax(0,{value}fr) minmax(0,{100-value}fr)"
                else:
                    if not isinstance(value, str) or value not in options[prop]:
                        raise ValueError("Unsupported design value for " + prop)
                    css = prop + ":" + options[prop][value]
                rules[key] = selector + "{" + css + "!important}"
    result = ""
    for desktop in (False, True):
        block = "".join(rule for (_, prop), rule in rules.items()
                        if (prop in ("columns", "split")) == desktop)
        if block:
            result += "\n@media screen" + (" and (min-width:1100px)" if desktop else "") + "{" + block + "}\n"
    return result


def apply_design(page, css):
    if not css:
        return page
    end = page.index("</style>", page.index("<style>"))
    return page[:end] + css + page[end:]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--config", type=Path, required=True)
    action = parser.add_mutually_exclusive_group(required=True)
    action.add_argument("--check-only", action="store_true")
    action.add_argument("--output", type=Path)
    parser.add_argument("--colors", type=read_palette, help="Requested #RRGGBB palette or default")
    parser.add_argument("--brand-colors", type=read_palette, help="Available brand palette")
    parser.add_argument("--design", type=Path, action="append", help="Optional design JSON. Repeat for targeted revisions.")
    args = parser.parse_args()
    colors = args.colors if args.colors is not None else args.brand_colors
    try:
        css = design_css(args.design)
        config = json.loads(args.config.read_text(encoding="utf-8-sig"), object_pairs_hook=strict_object)
        check(config)
        if args.output:
            require(args.output.suffix.lower() == ".html", "Output filename must end in .html")
            require(args.output.resolve() != args.config.resolve(), "Output must differ from input")
            output = apply_design(apply_palette(build(config), colors), css)
            page_text = output
            with args.output.open("x", encoding="utf-8") as output_file:
                output_file.write(page_text)
            print(f"Built {args.output.name} ({len(output.encode('utf-8')):,} bytes)")
        else:
            print(f"Structure passed for {config['mode']} map. Source accuracy and browser behavior were not checked.")
    except (OSError, ValueError, TypeError) as error:
        print(f"Dashboard error: {error}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())

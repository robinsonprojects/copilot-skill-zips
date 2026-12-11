"""Build an offline interactive slide deck; Python standard library only."""
import argparse
import hashlib
import html
import json
import math
import re
from pathlib import Path

VERSION = "0.1.0"
TYPES = {"summary", "timeline", "process", "comparison", "dashboard", "quiz", "scenario"}


def require(condition, message):
    if not condition:
        raise ValueError(message)


def text(value, location):
    require(isinstance(value, str) and bool(value.strip()), location + " must be nonempty text")


def number(value, location):
    require(type(value) in (int, float) and math.isfinite(value), location + " must be a finite number")


def keys(obj, allowed, location):
    require(isinstance(obj, dict), location + " must be an object")
    unknown = set(obj) - set(allowed.split())
    require(not unknown, location + ": unsupported fields " + ", ".join(sorted(unknown)))


def validate(config):
    keys(config, "version title subtitle audience status sources slides", "deck")
    require(type(config.get("version")) is int and config["version"] == 1, "version must be 1")
    text(config.get("title"), "title")
    text(config.get("status"), "status (e.g. Fictional demonstration or Source snapshot)")
    for field in ("subtitle", "audience"):
        if field in config:
            text(config[field], field)
    sources = config.get("sources", [])
    require(isinstance(sources, list), "sources must be an array")
    for source in sources:
        text(source, "source")
    slides = config.get("slides")
    require(isinstance(slides, list) and slides, "slides must be a nonempty array")
    ids = set()
    for index, slide in enumerate(slides):
        loc = "slide " + str(index + 1)
        keys(slide, "id type kicker title body hint notes items rows group_label value_label unit question options correct explanation model", loc)
        for field in ("id", "type", "title"):
            text(slide.get(field), loc + " " + field)
        require(slide["id"] not in ids, "duplicate slide id " + slide["id"])
        ids.add(slide["id"])
        kind = slide["type"]
        require(kind in TYPES, loc + " unsupported type " + kind)
        specific = {
            "summary": "items", "comparison": "items", "timeline": "items", "process": "items",
            "dashboard": "rows group_label value_label unit", "quiz": "question options correct explanation", "scenario": "model"
        }
        keys(slide, "id type kicker title body hint notes " + specific[kind], loc)
        for field in ("kicker", "body", "hint", "notes", "group_label", "value_label", "unit"):
            if field in slide:
                text(slide[field], loc + " " + field)
        if kind in {"summary", "timeline", "process", "comparison"}:
            items = slide.get("items")
            require(isinstance(items, list) and items, loc + " needs items")
            for item in items:
                keys(item, "title body label value", loc + " item")
                text(item.get("title"), loc + " item title")
                text(item.get("body"), loc + " item body")
                for field in ("label", "value"):
                    if field in item:
                        text(item[field], loc + " item " + field)
        if kind == "dashboard":
            rows = slide.get("rows")
            require(isinstance(rows, list) and rows, loc + " needs rows")
            for row in rows:
                keys(row, "label group value", loc + " row")
                text(row.get("label"), loc + " row label")
                text(row.get("group"), loc + " row group")
                number(row.get("value"), loc + " row value")
                require(row["value"] >= 0, loc + " bar chart requires nonnegative values")
            number(sum(row["value"] for row in rows), loc + " dashboard total")
        if kind == "quiz":
            text(slide.get("question"), loc + " question")
            opts = slide.get("options")
            require(isinstance(opts, list) and len(opts) >= 2, loc + " needs at least two options")
            for option in opts:
                text(option, loc + " option")
            correct = slide.get("correct")
            require(type(correct) is int and 0 <= correct < len(opts), loc + " correct must be a zero-based option index")
            text(slide.get("explanation"), loc + " explanation")
        if kind == "scenario":
            m = slide.get("model")
            keys(m, "label min max step initial baseline factor unit assumptions", loc + " model")
            for field in ("label", "unit", "assumptions"):
                text(m.get(field), loc + " model " + field)
            for field in ("min", "max", "step", "initial", "baseline", "factor"):
                number(m.get(field), loc + " model " + field)
            require(m["min"] < m["max"] and m["step"] > 0 and m["min"] <= m["initial"] <= m["max"], loc + " invalid slider range")
            for bound in (m["min"], m["max"]):
                number(m["baseline"] + bound * m["factor"], loc + " computed model result")
    return config


def build(config):
    validate(config)
    raw = json.dumps(config, ensure_ascii=False, allow_nan=False, separators=(",", ":"))
    # Data cannot terminate the script element or become executable markup.
    safe = raw.replace("&", "\\u0026").replace("<", "\\u003c").replace(">", "\\u003e").replace("\u2028", "\\u2028").replace("\u2029", "\\u2029")
    template = (Path(__file__).resolve().parent.parent / "assets/player.html").read_text(encoding="utf-8")
    replacements = {"__DECK_TITLE__": html.escape(config["title"], quote=True), "__BUILD_HASH__": hashlib.sha256(raw.encode()).hexdigest(), "__DECK_DATA__": safe}
    return re.sub(r"__DECK_TITLE__|__BUILD_HASH__|__DECK_DATA__", lambda match: replacements[match.group()], template)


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
        (primary, "#5740c7"),
        (secondary, "#006e77 #27a8ad #278d9a"),
        (tint, "#eeeafd"),
        (mix(colors[-1],255,65), "#ffcf68"),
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
    'header': ('header.shell', ''),
    'container': ('.stage', ''),
    'slide': ('.slide', ''),
    'cards': ('.grid', 'columns'),
    'card': ('.card', ''),
    'layout': ('.split', 'split'),
    'navigation': ('.nav', ''),
    'notes': ('.notes', ''),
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


def unique_config(pairs):
    obj = dict(pairs)
    if len(obj) != len(pairs):
        raise ValueError("Duplicate JSON key in the content configuration. Supply each field once.")
    return obj


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--config", required=True)
    parser.add_argument("--output")
    parser.add_argument("--check-only", action="store_true")
    parser.add_argument("--colors", type=read_palette, help="Requested #RRGGBB palette or default")
    parser.add_argument("--brand-colors", type=read_palette, help="Available brand palette")
    parser.add_argument("--design", type=Path, action="append", help="Optional design JSON. Repeat for targeted revisions.")
    args = parser.parse_args()
    colors = args.colors if args.colors is not None else args.brand_colors
    try:
        css = design_css(args.design)
        config = validate(json.loads(Path(args.config).read_text(encoding="utf-8"), object_pairs_hook=unique_config))
        if not args.check_only:
            require(args.output is not None, "--output is required unless --check-only")
            require(Path(args.output).resolve() != Path(args.config).resolve(), "output cannot overwrite the source JSON")
            page_text = apply_design(apply_palette(build(config), colors), css)
            with Path(args.output).open("x", encoding="utf-8") as output_file:
                output_file.write(page_text)
        print(json.dumps({"valid": True, "slides": len(config["slides"]), "builder": VERSION, "output": None if args.check_only else args.output}))
    except (ValueError, OSError, TypeError) as exc:
        parser.exit(2, "Build failed: " + str(exc) + "\n")


if __name__ == "__main__":
    main()

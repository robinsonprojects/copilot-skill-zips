"""Prepare a self-contained v4 dashboard for SharePoint Site Pages HTML upload."""
import argparse
from copy import deepcopy
from hashlib import sha256
from html import escape
import json
from pathlib import Path
import re
import sys
from urllib.parse import urlsplit

# Isolated interpreters can remove the script folder from their import path.
sys.path.insert(0, str(Path(__file__).resolve().parent))
from v4_contract import validate_config

ROOT = Path(__file__).resolve().parents[1]
MAX_PAGE_BYTES = 10_000_000
VERSION = "1.0.0"
RUNTIME = ("assets/core.js", "assets/sections-runtime.js")
DNS_HOST = re.compile(r"(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\Z")


def unique_object(pairs):
    result = dict(pairs)
    if len(result) != len(pairs):
        raise ValueError("The report contains a duplicate JSON member.")
    return result


def reject_constant(_value):
    raise ValueError("Use finite values or null.")


def read_config(path):
    config = json.loads(
        path.read_text(encoding="utf-8-sig"),
        object_pairs_hook=unique_object,
        parse_constant=reject_constant,
    )
    if not isinstance(config, dict) or "sections" not in config:
        raise ValueError("Use v4 section-based report JSON with a sections array.")
    validate_config(config)
    return config


def exact_hosts(values):
    hosts = set()
    for value in values:
        name = value.strip().lower()
        if len(name) > 253 or not DNS_HOST.fullmatch(name):
            raise ValueError("Approved link hosts must be exact domain names without a path or wildcard.")
        hosts.add(name)
    return hosts


def allowed_source(url, hosts):
    try:
        parts = urlsplit(url)
        return (parts.scheme == "https" and parts.hostname in hosts
                and parts.username is None and parts.password is None
                and parts.port in (None, 443)
                and not any(char.isspace() or ord(char) < 32 for char in url)
                and "\\" not in url)
    except ValueError:
        return False


def adapt(config, hosts):
    adapted = deepcopy(config)
    presentation = adapted.setdefault("presentation", {})
    notes = []
    if presentation.get("navigation") == "sticky":
        notes.append("Sticky contents switched to inline navigation.")
    if presentation.get("navigation") != "none":
        presentation["navigation"] = "inline"

    omitted = 0
    for source in adapted["sources"]:
        if "url" in source and not allowed_source(source["url"], hosts):
            del source["url"]
            omitted += 1
    if omitted:
        notes.append(f"{omitted} source URL(s) omitted. Source names, dates and notes were kept.")

    def disable_export(sections):
        count = 0
        for section in sections:
            if section["type"] == "table":
                count += bool(section.pop("allowExport", False))
            elif section["type"] == "tabs":
                for panel in section["panels"]:
                    count += disable_export(panel["sections"])
        return count

    exports = disable_export(adapted["sections"])
    if exports:
        notes.append(f"Removed browser CSV buttons from {exports} table(s).")
    return adapted, notes


def script_json(value):
    return (json.dumps(value, ensure_ascii=False, allow_nan=False, separators=(",", ":"))
            .replace("&", "\\u0026").replace("<", "\\u003c").replace(">", "\\u003e")
            .replace("\u2028", "\\u2028").replace("\u2029", "\\u2029"))


def project_report(config):
    """Keep only data bound to visible sections or their controls, across every tab."""
    source = config.get("datasets", {})
    needed = {}

    def visit(sections):
        for section in sections:
            kind = section["type"]
            if kind == "tabs":
                for panel in section["panels"]:
                    visit(panel["sections"])
            if kind not in {"metrics", "chart", "table"}:
                continue
            name = section["dataset"]
            keys = needed.setdefault(name, set())
            if kind == "table":
                keys.update(section.get("columns", [c["key"] for c in source[name]["columns"]]))
            elif kind == "chart":
                keys.add(section["groupBy"])
                if section["operation"] != "count":
                    keys.add(section["key"])
            else:
                keys.update(item["key"] for item in section["items"] if item["operation"] != "count")

    visit(config["sections"])
    result = config.copy()
    if "filters" in config:
        result["filters"] = [f for f in config["filters"] if f["dataset"] in needed]
        for f in result["filters"]:
            needed[f["dataset"]].add(f["key"])
    if "datasets" in config:
        result["datasets"] = {}
        for name, dataset in source.items():
            if name not in needed:
                continue
            keys = needed[name]
            columns = [c for c in dataset["columns"] if c["key"] in keys]
            # For count-only reports keep the row count without any original fields.
            result["datasets"][name] = {
                "columns": columns or [{"key": "record", "label": "Record", "type": "text"}],
                "rows": [{k:v for k,v in row.items() if k in keys} for row in dataset["rows"]]
            }
    return result


def describe_payload(config):
    for name, table in config.get("datasets", {}).items():
        keys = ", ".join(c["key"] for c in table["columns"])
        print(f"Embedded dataset {name} | {len(table['rows'])} rows | {keys}")


def assemble(config):
    config = project_report(config)
    template = (ROOT / "templates/sections.html").read_text(encoding="utf-8")
    scripts = {}
    for name in RUNTIME:
        data = (ROOT / name).read_bytes()
        script = data.decode("utf-8")
        if re.search(r"</script", script, re.IGNORECASE):
            raise ValueError("Unexpected script markup in a packaged runtime.")
        scripts[name] = (script, sha256(data).hexdigest())
    build = {
        "packageVersion": VERSION,
        "profile": "sharepoint-site-pages",
        "runtimeSha256": {name: digest for name, (_, digest) in scripts.items()},
    }
    title = escape(config["title"])
    values = {
        "@@TITLE@@": title,
        "@@FALLBACK_TITLE@@": title,
        "@@CONFIG@@": script_json(config),
        "@@BUILD_INFO@@": script_json(build),
        "@@RUNTIMES@@": "\n".join(f"<script>{script}</script>" for script, _ in scripts.values()),
        "@@LICENSES@@": escape((ROOT / "licenses/THIRD-PARTY-NOTICES.txt").read_text(encoding="utf-8")),
    }
    if any(template.count(marker) != 1 for marker in values):
        raise ValueError("The packaged template has missing or duplicate placeholders.")
    page = re.sub(r"@@[A-Z_]+@@", lambda match: values[match[0]], template).encode("utf-8")
    if len(page) >= MAX_PAGE_BYTES:
        raise ValueError("HTML must be below the SharePoint 10 MB limit. Agree on a smaller snapshot or split the report. No data was dropped.")
    return page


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
        (primary, "#3449de #076f83 #982c83 #0d62d8"),
        (secondary, "#a52db2 #087a5b #5b43c4"),
        (deep, "#172b65 #124451 #4d214e"),
        (tint, "#eef0ff #e4f5f4 #f8eaf5 #e1e8ff"),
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
    'header': ('.hero', ''),
    'filters': ('.filter-controls', ''),
    'cards': ('.metric-grid', 'columns'),
    'card': ('.report-metric', ''),
    'section': ('.report-section', ''),
    'sections': ('.section-grid', ''),
    'container': ('.wrap', ''),
    'navigation': ('.contents', ''),
    'tabs': ('.tab-list', ''),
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
    parser.add_argument("--config", required=True, type=Path)
    parser.add_argument("--link-host", action="append", default=[])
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
        config, notes = adapt(read_config(args.config), exact_hosts(args.link_host))
        describe_payload(project_report(config))
        page = assemble(config)
        if colors or css:
            page = apply_design(apply_palette(page.decode("utf-8"), colors), css).encode("utf-8")
            if len(page) >= MAX_PAGE_BYTES:
                raise ValueError("Styled page exceeds the SharePoint size budget.")
        if args.output:
            if args.output.suffix.lower() != ".html":
                raise ValueError("Choose a new output path ending in .html.")
            with args.output.open("xb") as stream:
                stream.write(page)
            print(f"Created {args.output.name}.")
        print(f"SharePoint HTML size: {len(page):,} bytes of a 10,000,000-byte budget.")
        for note in notes:
            print(note)
    except (OSError, ValueError, TypeError, KeyError, OverflowError, RecursionError) as error:
        parser.exit(2, f"Build failed: {error}\n")


if __name__ == "__main__":
    main()

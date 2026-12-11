#!/usr/bin/env python3
"""Validate dashboard data and assemble one offline HTML file; standard library only."""
import argparse
import hashlib
import html
import json
import math
from pathlib import Path
import re
import sys

VERSION = "2.0.0"
FORMATS = {"text", "number", "currency", "percent", "date"}


def fail(message):
    raise ValueError(message)


def text(value, location, required=False, limit=2000):
    if not isinstance(value, str) or len(value) > limit or (required and not value.strip()):
        fail(f"{location} must be {'a nonempty ' if required else 'a '}string of at most {limit} characters.")


def validate_config(config):
    if not isinstance(config, dict):
        fail("The configuration must be a JSON object.")
    allowed = {"title", "subtitle", "sampleData", "source", "columns", "rows", "filters", "metrics", "chart", "detailsTitleKey", "pageSize", "allowExport", "appearance", "definitions", "explorer", "charts"}
    if set(config) - allowed:
        fail("Unknown configuration fields: " + ", ".join(sorted(set(config) - allowed)))
    text(config.get("title"), "title", required=True, limit=160)
    text(config.get("subtitle", ""), "subtitle")
    if not isinstance(config.get("sampleData"), bool):
        fail("sampleData must explicitly be true or false.")
    source = config.get("source")
    if not isinstance(source, dict) or set(source) - {"label", "asOf", "notes"}:
        fail("source must contain label and optional asOf/notes strings.")
    text(source.get("label"), "source.label", required=True, limit=300)
    for key in ("asOf", "notes"):
        text(source.get(key, ""), f"source.{key}")
    columns = config.get("columns")
    if not isinstance(columns, list) or not 1 <= len(columns) <= 24:
        fail("columns must contain 1 to 24 column definitions.")
    keys = set()
    numeric_keys = set()
    for index, column in enumerate(columns):
        location = f"columns[{index}]"
        if not isinstance(column, dict) or set(column) - {"key", "label", "type", "decimals", "currency"}:
            fail(f"{location} has unsupported fields.")
        key = column.get("key")
        if not isinstance(key, str) or not re.fullmatch(r"[A-Za-z][A-Za-z0-9_]{0,63}", key) or key in {"constructor", "prototype", "__proto__"} or key in keys:
            fail(f"{location}.key must be a unique simple field name.")
        keys.add(key)
        text(column.get("label"), f"{location}.label", required=True, limit=100)
        kind = column.get("type", "text")
        if kind not in FORMATS:
            fail(f"{location}.type must be one of {sorted(FORMATS)}.")
        if kind in {"number", "currency", "percent"}:
            numeric_keys.add(key)
        decimals = column.get("decimals", 2 if kind in {"currency", "percent"} else 0)
        if type(decimals) is not int or not 0 <= decimals <= 6:
            fail(f"{location}.decimals must be an integer from 0 to 6.")
        if kind == "currency" and not re.fullmatch(r"[A-Z]{3}", column.get("currency", "")):
            fail(f"{location}.currency needs a three-letter uppercase currency code.")
    rows = config.get("rows")
    if not isinstance(rows, list) or len(rows) > 10000:
        fail("rows must be a list with at most 10,000 records; summarize larger inputs before building.")
    for index, row in enumerate(rows):
        if not isinstance(row, dict) or set(row) - keys:
            fail(f"rows[{index}] must be an object with only declared column keys.")
        for column in columns:
            key = column["key"]
            value = row.get(key)
            if value is None:
                continue
            if key in numeric_keys:
                if isinstance(value, bool) or not isinstance(value, (int, float)) or not math.isfinite(value) or abs(value) > 9e15:
                    fail(f"rows[{index}].{key} must be a finite JSON number (or null), not a formatted string.")
            else:
                if not isinstance(value, (str, int, float, bool)):
                    fail(f"rows[{index}].{key} must be a scalar value or null.")
                if isinstance(value, (int, float)) and not isinstance(value, bool) and not math.isfinite(value):
                    fail(f"rows[{index}].{key} must be finite.")
                if isinstance(value, str) and len(value) > 20000:
                    fail(f"rows[{index}].{key} is too long for a dashboard cell.")
            if column.get("type") == "date" and (not isinstance(value, str) or not re.fullmatch(r"\d{4}-\d{2}-\d{2}", value)):
                fail(f"rows[{index}].{key} must be an ISO date string YYYY-MM-DD or null.")
            if column.get("type") == "date":
                from datetime import date
                try:
                    date.fromisoformat(value)
                except ValueError:
                    fail(f"rows[{index}].{key} is not a valid calendar date.")
    filters = config.get("filters", [])
    if not isinstance(filters, list) or len(filters) > 6:
        fail("filters must contain at most six definitions.")
    filtered_keys = set()
    for item in filters:
        if not isinstance(item, dict) or set(item) - {"key", "label", "searchable"} or item.get("key") not in keys or item["key"] in filtered_keys:
            fail("Each filter needs a distinct declared key, a label, and optional searchable flag.")
        filtered_keys.add(item["key"])
        text(item.get("label"), "filter.label", required=True, limit=100)
        if "searchable" in item and not isinstance(item["searchable"], bool):
            fail("filter.searchable must be true or false.")
    metrics = config.get("metrics", [{"label": "Matching records", "operation": "count"}])
    if not isinstance(metrics, list) or not 1 <= len(metrics) <= 6:
        fail("metrics must contain 1 to 6 definitions.")
    for metric in metrics:
        if not isinstance(metric, dict) or set(metric) - {"label", "operation", "key", "decimals"}:
            fail("Each metric supports label, operation, key, and decimals only.")
        text(metric.get("label"), "metric.label", required=True, limit=100)
        operation = metric.get("operation")
        if operation not in {"count", "sum", "average"}:
            fail("metric.operation must be count, sum, or average.")
        if operation != "count" and metric.get("key") not in numeric_keys:
            fail("Sum/average metrics require a declared numeric key.")
        if "decimals" in metric and (type(metric["decimals"]) is not int or not 0 <= metric["decimals"] <= 6):
            fail("metric.decimals must be an integer from 0 to 6.")
    chart = config.get("chart")
    if chart is not None:
        if not isinstance(chart, dict) or set(chart) - {"title", "groupBy", "operation", "key"} or chart.get("groupBy") not in keys:
            fail("chart needs a declared groupBy key, title, operation, and optional numeric key.")
        text(chart.get("title"), "chart.title", required=True, limit=160)
        if chart.get("operation") not in {"count", "sum"}:
            fail("chart.operation must be count or sum.")
        if chart["operation"] == "sum" and chart.get("key") not in numeric_keys:
            fail("A sum chart needs a declared numeric key.")
    if config.get("detailsTitleKey", columns[0]["key"]) not in keys:
        fail("detailsTitleKey must be a declared column key.")
    if type(config.get("pageSize", 20)) is not int or not 5 <= config.get("pageSize", 20) <= 100:
        fail("pageSize must be an integer from 5 to 100.")
    if not isinstance(config.get("allowExport", False), bool):
        fail("allowExport must be true or false.")
    validate_extensions(config, keys, numeric_keys)
    return config


def validate_extensions(config, keys, numeric_keys):
    appearance = config.get("appearance", {})
    if not isinstance(appearance, dict) or set(appearance) - {"theme", "layout", "density", "brandLabel"}:
        fail("appearance supports theme, layout, density, and brandLabel only.")
    for key, options, default in [("theme", {"blue", "teal", "slate"}, "blue"),
                                  ("layout", {"summary", "records"}, "summary"),
                                  ("density", {"comfortable", "compact"}, "comfortable")]:
        if appearance.get(key, default) not in options:
            fail(f"appearance.{key} must be one of {sorted(options)}.")
    text(appearance.get("brandLabel", "Data workspace"), "appearance.brandLabel", required=True, limit=80)
    definitions = config.get("definitions", [])
    if not isinstance(definitions, list) or len(definitions) > 12:
        fail("definitions must contain up to 12 term/description objects.")
    for definition in definitions:
        if not isinstance(definition, dict) or set(definition) != {"term", "description"}:
            fail("Each definition needs term and description.")
        text(definition["term"], "definition.term", required=True, limit=100)
        text(definition["description"], "definition.description", required=True)
    explorer = config.get("explorer", {})
    if not isinstance(explorer, dict) or set(explorer) - {"allowCsvImport", "groupBy"}:
        fail("explorer supports allowCsvImport and groupBy only.")
    if not isinstance(explorer.get("allowCsvImport", True), bool):
        fail("explorer.allowCsvImport must be true or false.")
    if explorer.get("groupBy") is not None and explorer["groupBy"] not in keys:
        fail("explorer.groupBy must name a declared column.")
    charts = config.get("charts", [])
    if not isinstance(charts, list) or len(charts) > 6:
        fail("charts must contain at most six definitions.")
    column_types = {column["key"]: column.get("type", "text") for column in config["columns"]}
    for chart in charts:
        if not isinstance(chart, dict) or set(chart) - {"title", "type", "xKey", "yKey", "seriesKey", "operation", "valueKey", "unit", "description", "zoom"}:
            fail("Unsupported advanced chart fields.")
        text(chart.get("title"), "chart.title", required=True, limit=160)
        text(chart.get("unit"), "chart.unit", required=True, limit=100)
        text(chart.get("description", ""), "chart.description")
        kind = chart.get("type")
        if kind not in {"line", "bar", "heatmap"}:
            fail("Advanced chart.type must be line, bar, or heatmap.")
        if chart.get("xKey") not in keys:
            fail("Advanced chart.xKey must name a declared column.")
        if kind == "line" and column_types[chart["xKey"]] != "date":
            fail("Line charts require a date xKey (YYYY-MM-DD) for chronological order.")
        if kind == "heatmap":
            if chart.get("yKey") not in keys or "seriesKey" in chart:
                fail("Heatmaps need yKey and do not support seriesKey.")
        elif "yKey" in chart:
            fail("yKey is used only for heatmaps.")
        if "seriesKey" in chart and chart["seriesKey"] not in keys:
            fail("seriesKey must name a declared column.")
        if chart.get("operation") not in {"count", "sum", "average"}:
            fail("Advanced chart.operation must be count, sum, or average.")
        if chart["operation"] != "count" and chart.get("valueKey") not in numeric_keys:
            fail("Advanced sum/average charts require a numeric valueKey.")
        if not isinstance(chart.get("zoom", False), bool):
            fail("chart.zoom must be true or false.")


def safe_json(value):
    return json.dumps(value, ensure_ascii=False, allow_nan=False, separators=(",", ":")).replace("&", "\\u0026").replace("<", "\\u003c").replace(">", "\\u003e").replace("\u2028", "\\u2028").replace("\u2029", "\\u2029")


def inline_script(value):
    return re.sub(r"</script", r"<\\/script", value, flags=re.IGNORECASE)


def validate_package_config(config, root):
    validate_config(config)
    manifest = json.loads((root / "assets/package.json").read_text(encoding="utf-8"))
    mode = manifest["engine"]
    if mode == "echarts" and not config.get("charts"):
        fail("The Advanced Charts assembler needs at least one charts definition.")
    if mode != "echarts" and config.get("charts"):
        fail("charts definitions require the Advanced Charts package.")
    if mode != "tabulator" and "explorer" in config:
        fail("explorer options require the Data Explorer package.")
    if mode == "tabulator" and config.get("chart"):
        fail("The Data Explorer starter does not render charts; remove chart or use Advanced Charts.")
    return manifest



# Ordered, independently parseable source sections. No downloaded or user-selected paths.
PARTS = {
    "chart-core": "72b1311d47b32c663fd3fa17c1345c8637d49e37a42157497db77f629e31c200",
    "geometry": "38bbcd64957bf33eac8fee8f70d4dca8d88ae7fee926b54a3fdd71784dde0971",
    "graphics": "85ba738ac4b3a0fceed12f19c2ce39a84400cca2fe365867135fed347a3cbc24",
    "models": "cc7c036a093f0e828543dd116499fd27628235d8792f16e31ee7dd410a5a4a00",
    "series": "f3c08522a7004cb009e2d2e749950bd3c0d90c238ae87eba4e2be433d6070319",
    "scheduler": "6bf78a2eb735700edd612c6f9babb02c8140e8e04d44d087f6bba20e71373778",
    "dimensions": "a4ecd6a91e2e70f0cd087f96a0f712a26325f8b227b94a85173fd1af63ce6d4a",
    "coordinates": "83fef3371fabb55c1f01d0b601394c7bf1e42298cb78a95f72317dbffe1c7239",
    "layouts": "ec90016aee0bf46d9dde367f6cc711d0b20d8a7a692326d29aa07fdead946547",
    "axes": "1e2a3d102ae7450e364db737200f531343995d675f14cc9e679d14acff996cfd",
    "components": "00b9f0268597c5887c97dfbad0d4f04bf634950dcffd01b99bd966ba6aa99914",
    "svg": "3ed386fb128d0cafef2dc10500ea4fad3eead72bf332a3dd4fee36aa8663e504"
}

def vendor_script(root):
    sections = []
    for name, expected in PARTS.items():
        data = (root / "assets" / "vendor" / (name + ".js")).read_bytes()
        if hashlib.sha256(data).hexdigest() != expected:
            raise ValueError("Vendor source failed verification: " + name)
        sections.append(data.decode("utf-8"))
    body = "".join(sections)
    return "(() => {\n" + body + "\n})();\n"


def assemble(config, root):
    manifest = validate_package_config(config, root)
    mode = manifest["engine"]
    runtime_files = manifest["scripts"]
    scripts = [(root / item).read_text(encoding="utf-8") for item in runtime_files]
    vendor = vendor_script(root)
    scripts.insert(2, vendor)
    info = {"vendorSha256": hashlib.sha256(vendor.encode()).hexdigest(), "packageVersion": manifest["version"], "engine": mode,
            "networkRequired": False, "libraries": manifest["libraries"],
            "runtimeSha256": {item: hashlib.sha256((root/item).read_bytes()).hexdigest() for item in runtime_files}}
    template = (root / "templates/dashboard.html").read_text(encoding="utf-8")
    replacements = {
        "@@TITLE@@": html.escape(config["title"], quote=True),
        "@@CONFIG@@": safe_json(config), "@@BUILD_INFO@@": safe_json(info),
        "@@ENGINE@@": mode,
        "@@RUNTIMES@@": "\n".join("<script>" + inline_script(script) + "</script>" for script in scripts),
        "@@LICENSES@@": html.escape("".join((root / "licenses" / part).read_text(encoding="utf-8") for part in ("THIRD-PARTY-NOTICES.txt", "CHART-COMPONENT-NOTICES.txt")), quote=False),
    }
    for marker in replacements:
        if template.count(marker) != 1:
            fail(f"The package template must contain exactly one {marker} marker.")
    pattern = "|".join(re.escape(key) for key in replacements)
    return re.sub(pattern, lambda match: replacements[match.group(0)], template)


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
        (primary, "#224f8c #24558e #166b66 #475569 #1865c2 #0d64ce #076b85 #334f9a"),
        (deep, "#173e73 #173e70 #0d514e #334155"),
        (tint, "#edf3fa #edf3fb #eaf5f2 #edf0f4"),
        (secondary, "#b26728"),
        (strong[2 % len(strong)], "#4e7b53"),
        (strong[3 % len(strong)], "#80548c"),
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
    'header': ('.page-header', ''),
    'layout': ('.layout', 'split'),
    'filters': ('.filters', ''),
    'cards': ('.metric-grid', 'columns'),
    'card': ('.metric', ''),
    'panel': ('.panel', ''),
    'table': ('.table-panel', ''),
    'container': ('.shell', ''),
    'chart': ('.advanced-chart-panel', ''),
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
    parser.add_argument("--config", type=Path, required=True)
    parser.add_argument("--output", type=Path)
    parser.add_argument("--check-only", action="store_true")
    parser.add_argument("--colors", type=read_palette, help="Requested #RRGGBB palette or default")
    parser.add_argument("--brand-colors", type=read_palette, help="Available brand palette")
    parser.add_argument("--design", type=Path, action="append", help="Optional design JSON. Repeat for targeted revisions.")
    args = parser.parse_args()
    colors = args.colors if args.colors is not None else args.brand_colors
    try:
        css = design_css(args.design)
        config = json.loads(args.config.read_text(encoding="utf-8"), object_pairs_hook=unique_config, parse_constant=lambda value: fail(f"Invalid JSON constant {value}."))
        root = Path(__file__).resolve().parent.parent
        validate_package_config(config, root)
        if args.check_only:
            print("Configuration valid.")
            return
        if args.output is None:
            fail("Provide --output for the generated HTML file.")
        if args.output.resolve() == args.config.resolve():
            fail("Output must not replace the input configuration.")
        rendered = apply_design(apply_palette(assemble(config, root), colors), css)
        args.output.parent.mkdir(parents=True, exist_ok=True)
        page_text = rendered
        with args.output.open("x", encoding="utf-8") as output_file:
            output_file.write(page_text)
        print(f"Created {args.output} ({len(rendered.encode('utf-8')):,} bytes).")
    except (ValueError, OSError, TypeError) as error:
        print(f"Dashboard build failed: {error}", file=sys.stderr)
        raise SystemExit(2)


if __name__ == "__main__":
    main()

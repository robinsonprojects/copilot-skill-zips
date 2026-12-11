"""Build a browser-ready UI snapshot from a validated JSON file."""
import argparse
from collections import Counter
from datetime import date
from html import escape
import json
from pathlib import Path
import re
import sys
from string import Template


ASSETS = Path(__file__).resolve().parent.parent / "assets"


def text_field(data, key, limit, required=False, default=""):
    value = data.get(key)
    if value is None:
        value = default
    if not isinstance(value, str):
        raise ValueError(f"{key} must be text.")
    value = value.strip()
    if len(value) > limit or (required and not value):
        raise ValueError(f"{key} must contain {'1' if required else '0'}–{limit} characters.")
    return value


def list_field(data, key, minimum, maximum):
    items = data.get(key)
    if not isinstance(items, list) or not minimum <= len(items) <= maximum:
        raise ValueError(f"{key} must contain {minimum}–{maximum} entries.")
    return items


def object_fields(value, label, allowed):
    if not isinstance(value, dict):
        raise ValueError(f"{label} must be an object.")
    unknown = value.keys() - set(allowed.split())
    if unknown:
        raise ValueError(f"{label} has unknown fields: {', '.join(sorted(unknown))}.")
    return value


def read_workflow(data):
    object_fields(data, "workflow", "title steps")
    title = text_field(data, "title", 100, default="Process map") or "Process map"
    steps = []
    ids = set()
    for step in list_field(data, "steps", 1, 24):
        object_fields(step, "step", "id title body next")
        step_id = text_field(step, "id", 40, required=True)
        if not re.fullmatch(r"[a-z][a-z0-9-]*", step_id) or step_id in ids:
            raise ValueError(f"Invalid or duplicate step ID: {step_id!r}.")
        ids.add(step_id)
        routes = []
        for route in list_field({"next": step.get("next", [])}, "next", 0, 6):
            object_fields(route, "branch", "to label")
            routes.append((text_field(route, "to", 40, required=True),
                           text_field(route, "label", 70, required=True)))
        if len({target for target, _ in routes}) != len(routes):
            raise ValueError(f"Step {step_id!r} has duplicate destinations.")
        steps.append({
            "id": step_id,
            "title": text_field(step, "title", 100, required=True),
            "body": text_field(step, "body", 800, required=True),
            "routes": routes,
        })

    for step in steps:
        for target, _ in step["routes"]:
            if target not in ids:
                raise ValueError(f"Unknown branch destination: {target!r}.")

    by_id = {step["id"]: step for step in steps}
    waiting = [steps[0]["id"]]
    reachable = set()
    while waiting:
        step_id = waiting.pop()
        if step_id not in reachable:
            reachable.add(step_id)
            waiting.extend(target for target, _ in by_id[step_id]["routes"])
    if reachable != ids:
        raise ValueError(f"Unreachable steps: {', '.join(sorted(ids - reachable))}.")
    return title, steps


def read_records(data):
    statuses = [text_field({"status": item}, "status", 48, required=True)
                for item in list_field(data, "statusOrder", 1, 8)]
    if len(set(statuses)) != len(statuses):
        raise ValueError("Status names must be unique.")
    records = []
    for index, entry in enumerate(list_field(data, "records", 0, 250), start=1):
        object_fields(entry, f"Record {index}", "name status group date detail")
        status = text_field(entry, "status", 48, required=True)
        if status not in statuses:
            raise ValueError(f"Record {index} has an undeclared status: {status!r}.")
        raw_date = text_field(entry, "date", 10)
        if raw_date:
            try:
                if date.fromisoformat(raw_date).isoformat() != raw_date:
                    raise ValueError
            except ValueError:
                raise ValueError(f"Record {index} date must be a valid YYYY-MM-DD.") from None
        records.append({
            "name": text_field(entry, "name", 120, required=True),
            "status": status,
            "group": text_field(entry, "group", 80),
            "date": raw_date,
            "detail": text_field(entry, "detail", 800),
        })
    labels = (text_field(data, "groupLabel", 28, default="Team") or "Team",
              text_field(data, "dateLabel", 28, default="Target date") or "Target date")
    return statuses, records, labels


def parse_config(data):
    shared = "mode title summary source"
    mode = text_field(object_fields(data, "input", shared +
                      " records statusOrder groupLabel dateLabel workflow"), "mode", 9, required=True)
    options = {
        "dashboard": " records statusOrder groupLabel dateLabel workflow",
        "explorer": " records statusOrder groupLabel dateLabel",
        "workflow": " workflow",
    }
    if mode not in options:
        raise ValueError("mode must be dashboard, explorer, or workflow.")
    object_fields(data, mode, shared + options[mode])
    return {
        "mode": mode,
        "title": text_field(data, "title", 100, required=True),
        "summary": text_field(data, "summary", 320),
        "source": text_field(data, "source", 280, required=True),
        "records": read_records(data) if mode != "workflow" else None,
        "workflow": read_workflow(data.get("workflow")) if mode == "workflow" or "workflow" in data else None,
    }


def metric(label, count, token, tone):
    return (f'<div class="metric tone-{tone}"><dt>{escape(label)}</dt>'
            f'<dd data-total="{token}">{count}</dd></div>')


def render_overview(statuses, records, controls):
    counts = Counter(record["status"] for record in records)
    metrics = [metric("Total records", len(records), "all", "ink")]
    bars = []
    for index, status in enumerate(statuses):
        value = counts[status]
        if index < 3:
            metrics.append(metric(status, value, index, index))
        bars.append(f'<li class="bar tone-{index}" data-bar="{index}">'
                    f'<span>{escape(status)}</span><strong>{value}</strong>'
                    f'<meter aria-hidden="true" min="0" max="{len(records) or 1}" value="{value}"></meter></li>')
    return f'''<section aria-labelledby="overview-title" id="overview" class="section">
      <h2 id="overview-title">Overview</h2>
      {controls}
      <dl class="metrics">{''.join(metrics)}</dl>
      <figure class="chart">
        <figcaption><h3>Status breakdown</h3><p>Share of matching records, by status</p></figcaption>
        <ul class="bars">{''.join(bars)}</ul>
      </figure>
    </section>'''


def option(value, label):
    return f'<option value="{escape(value)}">{escape(label)}</option>'


def render_controls(statuses, records, labels):
    group_label, date_label = labels
    groups = sorted({record["group"] for record in records if record["group"]}, key=lambda name: (name.casefold(), name))
    group_options = [option(f"g:{group}", group) for group in groups]
    if any(not record["group"] for record in records):
        group_options.append(option("g:", f"Missing {group_label.lower()}"))
    status_options = [option(str(index), status) for index, status in enumerate(statuses)]
    return f'''<div id="filters" class="filters" hidden>
      <div class="field search"><label for="query">Search records</label>
        <input id="query" type="search" placeholder="Search names, groups or details"></div>
      <div class="field"><label for="group">{escape(group_label)}</label>
        <select id="group"><option value="">All</option>{''.join(group_options)}</select></div>
      <div class="field"><label for="status">Status</label>
        <select id="status"><option value="">All statuses</option>{''.join(status_options)}</select></div>
      <div class="field"><label for="sort">Sort by</label><select id="sort">
        <option value="input">Original order</option><option value="name">Name (A–Z)</option>
        {option('date', f'{date_label} (earliest)')}
      </select></div>
      <button type="button" id="clear" class="button">Reset filters</button>
    </div>'''


def render_row(record, index, status_index):
    name, group, status, raw_date, detail = (escape(record[key]) for key in ("name", "group", "status", "date", "detail"))
    item = f'<details><summary>{name}</summary><p class="row-detail">{detail}</p></details>' if detail else name
    display_date = f'<time datetime="{raw_date}">{raw_date}</time>' if raw_date else '<span aria-label="Date unavailable">—</span>'
    return f'''<tr data-row="{index}" data-name="{name}" data-group="g:{group}" data-status="{status_index}" data-date="{raw_date}">
      <th scope="row">{item}</th><td>{group or "Unassigned"}</td>
      <td><span class="chip tone-{status_index}">{status}</span></td><td>{display_date}</td></tr>'''


def render_records(statuses, records, labels, controls=""):
    group_label, date_label = map(escape, labels)
    status_indices = {status: index for index, status in enumerate(statuses)}
    rows = [render_row(record, index, status_indices[record["status"]]) for index, record in enumerate(records)]
    empty = "No records were supplied." if not rows else "No records match these filters."
    ending = "" if len(rows) == 1 else "s"
    return f'''<section aria-labelledby="records-title" id="records" class="section">
      <div class="section-heading"><h2 id="records-title">Records</h2>
        <p id="result-count" role="status">{len(rows)} record{ending}</p></div>
      {controls}
      <div class="table-frame" tabindex="0" role="region" aria-labelledby="records-title">
        <table><thead><tr><th scope="col">Name</th><th scope="col">{group_label}</th>
          <th scope="col">Status</th><th scope="col">{date_label}</th></tr></thead>
          <tbody id="rows">{''.join(rows)}</tbody></table>
      </div>
      <p class="empty" id="empty"{' hidden' if rows else ''}>{empty}</p>
    </section>'''


def render_workflow(title, steps):
    step_names = {step["id"]: escape(step["title"]) for step in steps}
    cards = []
    for number, step in enumerate(steps, start=1):
        routes = [f'<li><a href="#step-{target}">{escape(label)} <span aria-hidden="true">→</span> '
                  f'<span>{step_names[target]}</span></a></li>' for target, label in step["routes"]]
        options = f'<ul class="routes">{"".join(routes)}</ul>' if routes else '<p class="endpoint">End of path</p>'
        cards.append(f'''<li id="step-{step['id']}" class="step" tabindex="-1">
          <span class="step-number" aria-hidden="true">{number:02}</span>
          <div class="step-copy"><h3>{escape(step["title"])}</h3><p>{escape(step["body"])}</p></div>
          <div class="step-paths">{options}</div>
        </li>''')
    return f'''<section aria-labelledby="workflow-title" id="workflow" class="section">
      <div class="section-heading"><h2 id="workflow-title">{escape(title)}</h2>
        <a href="#step-{steps[0]['id']}" class="button">Go to first step</a></div>
      <ol class="steps" id="steps" aria-label="Process steps">{''.join(cards)}</ol>
    </section>'''


def build_page(config):
    sections = {}
    if config["records"]:
        statuses, records, labels = config["records"]
        controls = render_controls(statuses, records, labels)
        if config["mode"] == "dashboard":
            sections["overview"] = ("Overview", render_overview(statuses, records, controls))
            controls = ""
        sections["records"] = ("Records", render_records(statuses, records, labels, controls))
    if config["workflow"]:
        title, steps = config["workflow"]
        sections["workflow"] = (title, render_workflow(title, steps))

    links = "".join(f'<a href="#{key}">{escape(label)}</a>' for key, (label, _) in sections.items())
    nav = f'<nav class="jump" aria-label="On this page">{links}</nav>' if len(sections) > 1 else ""
    summary = f'<p class="summary">{escape(config["summary"])}</p>' if config["summary"] else ""
    return Template((ASSETS / "page.html").read_text(encoding="utf-8")).substitute(
        title=escape(config["title"]), summary=summary, source=escape(config["source"]),
        navigation=nav, sections="\n".join(html for _, html in sections.values()),
        runtime=(ASSETS / "ui.js").read_text(encoding="utf-8"),
    )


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
        (deep, "#182944 #304568"),
        (primary, "#234674 #a34b15"),
        (secondary, "#cb6b3e"),
        (mix(colors[-1],255,74), "#ffc49f"),
        (strong[0 % len(strong)], "#9a4824"),
        (mix(colors[0 % len(colors)],255,94), "#fbede5"),
        (strong[1 % len(strong)], "#255a92"),
        (mix(colors[1 % len(colors)],255,94), "#eaf1fa"),
        (strong[2 % len(strong)], "#246650"),
        (mix(colors[2 % len(colors)],255,94), "#e8f3ed"),
        (strong[3 % len(strong)], "#764a82"),
        (mix(colors[3 % len(colors)],255,94), "#f4ebf7"),
        (strong[4 % len(strong)], "#6e5614"),
        (mix(colors[4 % len(colors)],255,94), "#f7f1de"),
        (strong[5 % len(strong)], "#32626c"),
        (mix(colors[5 % len(colors)],255,94), "#e7f3f5"),
        (strong[6 % len(strong)], "#85466b"),
        (mix(colors[6 % len(colors)],255,94), "#f8ebf3"),
        (strong[7 % len(strong)], "#535d70"),
        (mix(colors[7 % len(colors)],255,94), "#edeff3"),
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
    'layout': ('.hero-grid', 'split'),
    'filters': ('.filters', 'columns'),
    'cards': ('.metrics', 'columns'),
    'card': ('.metric', ''),
    'panel': ('.chart', ''),
    'table': ('.table-frame', ''),
    'steps': ('.steps', ''),
    'step': ('.step', ''),
    'navigation': ('.jump', ''),
    'container': ('.frame', ''),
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
    command = parser.add_mutually_exclusive_group(required=True)
    command.add_argument("--check-only", action="store_true")
    command.add_argument("--output", type=Path)
    parser.add_argument("--colors", type=read_palette, help="Requested #RRGGBB palette or default")
    parser.add_argument("--brand-colors", type=read_palette, help="Available brand palette")
    parser.add_argument("--design", type=Path, action="append", help="Optional design JSON. Repeat for targeted revisions.")
    args = parser.parse_args()
    colors = args.colors if args.colors is not None else args.brand_colors
    try:
        css = design_css(args.design)
        data = json.loads(args.config.read_text(encoding="utf-8-sig"), object_pairs_hook=unique_config)
        config = parse_config(data)
        if args.check_only:
            print(f"Valid {config['mode']} configuration.")
        else:
            if args.output.suffix.lower() != ".html" or args.output.resolve() == args.config.resolve():
                raise ValueError("Choose a separate output path ending in .html.")
            page_text = apply_design(apply_palette(build_page(config), colors), css)
            with args.output.open("x", encoding="utf-8") as output_file:
                output_file.write(page_text)
            print(f"Wrote {args.output}")
    except (OSError, ValueError) as error:
        print(f"Input error: {error}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())

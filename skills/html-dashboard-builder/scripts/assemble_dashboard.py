#!/usr/bin/env python3
"""Assemble section-based reports or legacy dashboards using standard-library Python."""
import argparse
from datetime import date
import hashlib
import html
import importlib.util
import json
import math
from pathlib import Path
import re
import sys

ROOT=Path(__file__).resolve().parent.parent
FORMATS={'text','number','currency','percent','date'}

def fail(message):raise ValueError(message)
def string(value,path,required=False):
    if not isinstance(value,str) or (required and not value.strip()):fail(path+' must be '+('a nonempty string.' if required else 'a string.'))
def fields(value,allowed,path):
    if not isinstance(value,dict) or set(value)-allowed:fail(path+' has unsupported fields or is not an object.')
def identity(value,path):
    if not isinstance(value,str) or not re.fullmatch(r'[A-Za-z][A-Za-z0-9_-]*',value):fail(path+' must begin with a letter and contain letters, numbers, _ or -.')
def integer(value,path,minimum=1):
    if type(value) is not int or value<minimum:fail(path+f' must be an integer >= {minimum}.')
def paragraphs(value,path):
    if not isinstance(value,list):fail(path+' must be a list of paragraphs.')
    for i,paragraph in enumerate(value):string(paragraph,f'{path}[{i}]')

def validate_config(config):
    fields(config,{'title','subtitle','sampleData','sources','presentation','datasets','filters','sections'},'report')
    string(config.get('title'),'title',True);string(config.get('subtitle',''),'subtitle')
    if not isinstance(config.get('sampleData'),bool):fail('sampleData must explicitly be true or false.')
    sources=config.get('sources')
    if not isinstance(sources,list) or not sources:fail('sources needs at least one supplied source label.')
    for i,source in enumerate(sources):
        fields(source,{'label','asOf','notes','url'},f'sources[{i}]');string(source.get('label'),'source.label',True)
        for key in ['asOf','notes']:string(source.get(key,''),'source.'+key)
        if 'url' in source and (not isinstance(source['url'],str) or not re.match(r'^https?://[^\s]+$',source['url'])):fail('source.url must be an http(s) URL.')
    presentation=config.get('presentation',{})
    fields(presentation,{'palette','navigation','brandLabel','width'},'presentation')
    if presentation.get('palette','electric') not in {'electric','ocean','berry'}:fail('presentation.palette must be electric, ocean, or berry.')
    if presentation.get('navigation','sticky') not in {'sticky','inline','none'}:fail('presentation.navigation must be sticky, inline, or none.')
    if presentation.get('width','wide') not in {'wide','editorial'}:fail('presentation.width must be wide or editorial.')
    string(presentation.get('brandLabel','Data story'),'presentation.brandLabel')
    datasets=config.get('datasets',{})
    if not isinstance(datasets,dict):fail('datasets must map names to column/row objects.')
    for name,dataset in datasets.items():
        identity(name,'dataset name');fields(dataset,{'columns','rows'},'dataset '+name)
        columns=dataset.get('columns');rows=dataset.get('rows')
        if not isinstance(columns,list) or not columns:fail(name+'.columns must contain declared fields.')
        if not isinstance(rows,list):fail(name+'.rows must be a list.')
        keys=set()
        for col in columns:
            fields(col,{'key','label','type','currency','decimals'},'column');key=col.get('key');identity(key,'column.key')
            if key in keys or key in {'__proto__','constructor','prototype'}:fail('Column keys must be unique and safe.')
            keys.add(key);string(col.get('label'),'column.label',True)
            kind=col.get('type','text')
            if kind not in FORMATS:fail('Unsupported column.type.')
            decimals=col.get('decimals',2 if kind in {'currency','percent'} else 0)
            if type(decimals) is not int or not 0<=decimals<=6:fail('column.decimals must be 0–6.')
            if kind=='currency' and not re.fullmatch('[A-Z]{3}',col.get('currency','')):fail('Currency needs a three-letter code.')
        for i,row in enumerate(rows):
            if not isinstance(row,dict) or set(row)-keys:fail(f'{name}.rows[{i}] has undeclared fields.')
            for col in columns:
                value=row.get(col['key']);kind=col.get('type','text')
                if value is None:continue
                if kind in {'number','currency','percent'}:
                    if isinstance(value,bool) or not isinstance(value,(int,float)) or not math.isfinite(value) or abs(value)>9e15:fail(f'{name}.rows[{i}].{col["key"]} needs a finite numeric value or null.')
                elif not isinstance(value,(str,int,float,bool)) or isinstance(value,float) and not math.isfinite(value):fail('Cells must be finite scalar values or null.')
                if kind=='date':
                    if not isinstance(value,str) or not re.fullmatch(r'\d{4}-\d{2}-\d{2}',value):fail('Dates must be YYYY-MM-DD or null.')
                    try:date.fromisoformat(value)
                    except ValueError:fail('Invalid calendar date: '+value)
    def dataset_for(section):
        name=section.get('dataset')
        if name not in datasets:fail('Section needs a declared dataset.')
        return {col['key']:col for col in datasets[name]['columns']}
    def metric(item,columns):
        fields(item,{'label','operation','key','decimals'},'metric');string(item.get('label'),'metric.label',True)
        if item.get('operation') not in {'count','sum','average'}:fail('operation must be count, sum, or average.')
        if item['operation']!='count' and (item.get('key') not in columns or columns[item['key']].get('type') not in {'number','currency','percent'}):fail('Sum/average needs a numeric field.')
        if 'decimals' in item and (type(item['decimals']) is not int or not 0<=item['decimals']<=6):fail('metric.decimals must be 0–6.')
    used=set()
    def section_list(sections,nested=False):
        if not isinstance(sections,list) or not sections:fail('sections must contain one or more sections.')
        for section in sections:
            base={'id','type','title','intro','sourceNote','tone','width'}
            extra={'prose':{'paragraphs'},'callout':{'body'},'list':{'items','ordered'},'metrics':{'dataset','items'},'chart':{'dataset','chartType','groupBy','operation','key','unit','maxGroups'},'table':{'dataset','columns','pageSize','allowExport'},'accordion':{'items'},'tabs':{'panels'}}
            if not isinstance(section,dict) or section.get('type') not in extra:fail('Unsupported section type.')
            kind=section['type'];fields(section,base|extra[kind],'section')
            ident=section.get('id');identity(ident,'section.id')
            if ident in used:fail('Section/panel IDs must be globally unique.')
            used.add(ident);string(section.get('title'),'section.title',True)
            for key in ['intro','sourceNote']:string(section.get(key,''),'section.'+key)
            if section.get('tone','plain') not in {'plain','soft','accent','dark'}:fail('Unsupported section.tone.')
            if section.get('width','full') not in {'full','half'}:fail('Section width must be full or half.')
            if kind=='prose':paragraphs(section.get('paragraphs'),'paragraphs')
            elif kind=='callout':string(section.get('body'),'callout.body',True)
            elif kind=='list':
                paragraphs(section.get('items'),'list.items')
                if not isinstance(section.get('ordered',False),bool):fail('ordered must be true or false.')
            elif kind=='metrics':
                columns=dataset_for(section)
                if not isinstance(section.get('items'),list) or not section['items']:fail('metrics.items must contain definitions.')
                for item in section['items']:metric(item,columns)
            elif kind=='chart':
                columns=dataset_for(section)
                if section.get('chartType','bar') not in {'bar','line'}:fail('Native charts support bar and line.')
                if section.get('groupBy') not in columns:fail('chart.groupBy needs a declared field.')
                metric({key:section[key] for key in ['operation','key'] if key in section}|{'label':section['title']},columns)
                string(section.get('unit'),'chart.unit',True)
                if section.get('chartType')=='line' and columns[section['groupBy']].get('type')!='date':fail('Line groupBy must be a date field.')
                if 'maxGroups' in section:integer(section['maxGroups'],'maxGroups')
            elif kind=='table':
                columns=dataset_for(section)
                if 'columns' in section and (not isinstance(section['columns'],list) or not section['columns'] or len(set(section['columns']))!=len(section['columns']) or any(key not in columns for key in section['columns'])):fail('Table columns must be distinct declared field keys.')
                integer(section.get('pageSize',20),'table.pageSize')
                if not isinstance(section.get('allowExport',False),bool):fail('allowExport must be true or false.')
            elif kind=='accordion':
                if not isinstance(section.get('items'),list) or not section['items']:fail('Accordion needs items.')
                for item in section['items']:
                    fields(item,{'title','paragraphs'},'accordion item');string(item.get('title'),'accordion title',True);paragraphs(item.get('paragraphs'),'accordion paragraphs')
            elif kind=='tabs':
                if nested:fail('Place tab sections at the top level; panels can contain other section types, but not another tabs section.')
                if not isinstance(section.get('panels'),list) or not section['panels']:fail('Tabs need panels.')
                for panel in section['panels']:
                    fields(panel,{'id','label','sections'},'tab panel');identity(panel.get('id'),'panel.id')
                    if panel['id'] in used:fail('Section/panel IDs must be globally unique.')
                    used.add(panel['id']);string(panel.get('label'),'panel.label',True);section_list(panel.get('sections'),True)
    filters=config.get('filters',[])
    if not isinstance(filters,list):fail('filters must be a list.')
    filter_ids=set()
    for item in filters:
        fields(item,{'id','dataset','key','label'},'filter');identity(item.get('id'),'filter.id')
        if item['id'] in filter_ids:fail('Filter IDs must be unique.')
        filter_ids.add(item['id']);columns=dataset_for(item)
        if item.get('key') not in columns:fail('filter.key needs a declared field.')
        string(item.get('label'),'filter.label',True)
    section_list(config.get('sections'))
    return config

def safe_json(value):return json.dumps(value,ensure_ascii=False,allow_nan=False,separators=(',',':')).replace('&','\\u0026').replace('<','\\u003c').replace('>','\\u003e').replace('\u2028','\\u2028').replace('\u2029','\\u2029')
def inline_script(value):return re.sub(r'</script',r'<\\/script',value,flags=re.I)
def legacy():
    spec=importlib.util.spec_from_file_location('legacy_assembler',Path(__file__).with_name('legacy_assembler.py'));module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module);return module

def validate_package_config(config,root=ROOT):
    if isinstance(config,dict) and 'sections' in config:
        validate_config(config);return json.loads((root/'assets/package.json').read_text())
    return legacy().validate_package_config(config,root)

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


def assemble(config,root=ROOT):
    if not isinstance(config,dict) or 'sections' not in config:return legacy().assemble(config,root)
    config=project_report(config)
    manifest=validate_package_config(config,root);paths=manifest['sectionScripts']
    info={'packageVersion':manifest['version'],'engine':'native-sections','layout':'sections','networkRequired':False,'topLevelSections':len(config['sections']),'runtimeSha256':{path:hashlib.sha256((root/path).read_bytes()).hexdigest() for path in paths}}
    template=(root/'templates/sections.html').read_text()
    replacements={'@@TITLE@@':html.escape(config['title'],quote=True),'@@CONFIG@@':safe_json(config),'@@BUILD_INFO@@':safe_json(info),'@@RUNTIMES@@':'\n'.join('<script>'+inline_script((root/path).read_text())+'</script>' for path in paths),'@@LICENSES@@':html.escape((root/'licenses/THIRD-PARTY-NOTICES.txt').read_text(),quote=False)}
    for marker in replacements:
        if template.count(marker)!=1:fail('Missing/duplicate template marker '+marker)
    return re.sub('|'.join(re.escape(key) for key in replacements),lambda match:replacements[match[0]],template)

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
        (primary, "#3449de #076f83 #982c83 #0d62d8"),
        (secondary, "#a52db2 #087a5b #5b43c4"),
        (deep, "#172b65 #124451 #4d214e"),
        (tint, "#eef0ff #e4f5f4 #f8eaf5 #e1e8ff"),
        (primary, "#244fca #304ed2 #12604b #076977 #245de8"),
        (tint, "#edf1ff #edf0ff #e7f2eb #e8f3f4"),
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
    'header': ('.hero,.page-header,.brief-hero,.nav-hero,.ops-header', ''),
    'filters': ('.filter-controls,.filters,.controls', ''),
    'cards': ('.metric-grid', 'columns'),
    'card': ('.report-metric,.metric', ''),
    'section': ('.report-section', ''),
    'sections': ('.section-grid', ''),
    'container': ('.wrap,.shell', ''),
    'navigation': ('.contents', ''),
    'tabs': ('.tab-list', ''),
    'panel': ('.panel', ''),
    'layout': ('.layout', 'split'),
    'resources': ('.resource-cards', 'columns'),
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
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('--config',type=Path,required=True);parser.add_argument('--output',type=Path);parser.add_argument('--check-only',action='store_true')
    parser.add_argument("--colors", type=read_palette, help="Requested #RRGGBB palette or default")
    parser.add_argument("--brand-colors", type=read_palette, help="Available brand palette")
    parser.add_argument("--design", type=Path, action="append", help="Optional design JSON. Repeat for targeted revisions.")
    args = parser.parse_args()
    colors = args.colors if args.colors is not None else args.brand_colors
    try:
        css = design_css(args.design)
        config=json.loads(args.config.read_text(),object_pairs_hook=unique_config, parse_constant=lambda value:fail('Invalid JSON constant '+value));validate_package_config(config)
        if 'sections' in config: describe_payload(project_report(config))
        if args.check_only:print('Configuration valid.');return
        if args.output is None:fail('Provide --output.')
        if args.output.resolve()==args.config.resolve():fail('Output must not replace input configuration.')
        rendered = apply_design(apply_palette(assemble(config), colors), css)
        args.output.parent.mkdir(parents=True, exist_ok=True)
        with args.output.open("x", encoding="utf-8") as output_file:
            output_file.write(rendered)
        print(f'Created {args.output} ({len(rendered.encode()):,} bytes).')
    except (ValueError,OSError,TypeError,KeyError) as error:print('Build failed: '+str(error),file=sys.stderr);raise SystemExit(2)

if __name__=='__main__':main()

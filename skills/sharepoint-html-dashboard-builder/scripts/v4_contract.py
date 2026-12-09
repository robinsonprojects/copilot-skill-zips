"""Section configuration validation from the workspace HTML Dashboard Builder v4."""
from datetime import date
import math
import re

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

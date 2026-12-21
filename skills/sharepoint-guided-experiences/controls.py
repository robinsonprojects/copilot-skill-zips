"""Validated enhancements. No owner-supplied markup or runtime code."""
import json,re,math,hashlib
from html import escape

def check(test,msg='Check v5 controls'):
    if not test: raise ValueError(msg)

def text(v,limit=150):
    check(isinstance(v,str) and 0<len(v.strip())<=limit and not re.search(r'[\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069]',v),'Use short plain text')
    return escape(v.strip())

def key(c):
    value=c.get('id','t-'+hashlib.sha256(c['title'].strip().casefold().encode()).hexdigest()[:16])
    check(isinstance(value,str) and re.fullmatch('[a-z][a-z0-9-]{0,59}',value),'Check permanent card ID')
    return value

def many(values,n=20,m=1):
    check(isinstance(values,list) and m<=len(values)<=n,'Check list length')
    return values

def props(obj,names):
    check(isinstance(obj,dict) and set(obj)<=set(names.split()),'Unknown option in '+names)

def facets(c):
    f=c.get('tags',{})
    check(isinstance(f,dict) and len(f)<=6)
    for k,v in f.items():
        text(k,28); text(v,45)
        check(k not in ('__proto__','constructor','prototype'))
    return f

def attribute(obj):
    return escape(json.dumps(obj,ensure_ascii=False,separators=(',',':')))

def extra(c,picture):
    status=text(c['status'],24) if 'status' in c else ''
    meta=f'id="task-{key(c)}" data-key="{key(c)}" data-tags="{attribute(facets(c))}"'
    if c.get('featured',False):
        check(c['featured'] is True);meta+=' data-featured="1"'
    if status:status=f'<span class="stamp">{status}</span>'
    out=''
    if 'tip' in c:
        out+='<details><summary>More information</summary><p>'+text(c['tip'],450)+'</p></details>'
    if 'copy' in c:
        out+='<div class="snippet"><p>'+text(c['copy'],1200)+'</p></div>'
    if 'stepsMode' in c:
        check(c.get('steps') and c['stepsMode'] in ('checklist','wizard'),'Provide ordered steps')
        out+=f'<div class="stepper" data-mode="{c["stepsMode"]}"></div>'
    if 'guide' in c:
        paths=c['guide']
        count=0
        def branch(q,depth):
            nonlocal count
            count+=1
            check(depth<=5 and count<=48,'Split a long decision tree')
            if isinstance(q,str):return '<p>'+text(q,500)+'</p>'
            props(q,'ask choices')
            items=many(q['choices'],6,2)
            body='<p>'+text(q['ask'],240)+'</p>'
            for pair in items:
                a,b=many(pair,2,2)
                body+='<details><summary>'+text(a,100)+'</summary>'+branch(b,depth+1)+'</details>'
            return '<div class="branch">'+body+'</div>'
        check(isinstance(paths,dict))
        out+='<div class="guide">'+branch(paths,1)+'</div>'
    if 'tabs' in c:
        body=''
        for item in many(c['tabs'],6,2):
            title,copy=many(item,2,2)
            body+='<details><summary>'+text(title,50)+'</summary><p>'+text(copy,1200)+'</p></details>'
        out+='<div class="panes">'+body+'</div>'
    if 'gallery' in c:
        imgs=[]
        for art in many(c['gallery'],6):
            text(art['alt'],200)
            imgs.append(picture(art,'slide'))
        out+='<div class="gallery">'+''.join(imgs)+'</div>'
    return meta,status,out

def dashboard(panel):
    props(panel,'type title columns rows unit source')
    style=panel['type']
    check(style in ('table','bars','timeline','compare','flow'),'Choose a supported panel')
    title=text(panel['title'],90)
    cols=many(panel['columns'],8 if style=='table' else 2,2)
    headers=''.join('<th scope="col">'+text(col,55)+'</th>' for col in cols)
    rows=many(panel['rows'],200)
    unit=text(panel['unit'],32) if 'unit' in panel else ''
    if style=='bars':
        check(all(isinstance(r,list) and len(r)==2 and type(r[1]) in (float,int) and 0<=r[1]<=1e12 for r in rows),'Use finite, nonnegative values')
        top=max(r[1] for r in rows) or 1
    body=''
    for row in rows:
        many(row,len(cols),len(cols))
        cells=''
        for i,v in enumerate(row):
            if type(v) in (int,float):
                check(math.isfinite(v));v=str(v)
            label=text(v,280)
            if style=='bars' and i:label=f'<span class="meter" style="width:{100*row[1]/top:.4f}%" aria-hidden="true"></span>'+label+' '+unit
            metric=f' data-numeric="{row[1]}"' if style=='bars' and i else ''
            cells+='<td'+metric+'>'+label+'</td>' 
        body+='<tr>'+cells+'</tr>'
    source='<p>'+text(panel['source'],160)+'</p>' if 'source' in panel else ''
    return f'<section class="panel {style}"><h2>{title}</h2>{source}<div class="scroll" role="region" aria-label="{title}" tabindex="0"><table aria-label="{title}"><thead><tr>{headers}</tr></thead><tbody>{body}</tbody></table></div></section>'

def controls(data):
    opts=data.get('ui',{})
    props(opts,'filters views reading dark share lift sidebar fluid banner panels')
    flags=[]
    for name in sorted(set(opts)-{'banner','panels'}):
        check(type(opts[name]) is bool)
        if opts[name]:flags.append(name)
    cards=[c for g in data['groups'] for c in g['cards']]
    check(len(set(key(c) for c in cards))==len(cards),'Duplicate card ID')
    check(len({n for c in cards for n in facets(c)})<=6,'Limit this page to six filter labels')
    lead='<aside class="notice">'+text(opts['banner'],300)+'</aside>' if 'banner' in opts else ''
    panels=''.join(dashboard(x) for x in many(opts.get('panels',[]),6,0))
    return lead+'<div class="tools" id="options" data-flags="'+' '.join(flags)+'"></div>'+panels

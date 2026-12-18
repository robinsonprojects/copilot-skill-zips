"""One explicit, ordered page map. Only confirmed page URLs may be remapped."""
import json,re
from pathlib import Path
from urllib.parse import urlsplit,unquote

def ensure(ok,msg):
    if not ok:
        raise ValueError(msg)

def unique(pairs):
    obj=dict(pairs)
    ensure(len(obj)==len(pairs),'Duplicate JSON field')
    return obj

def load(name,limit=5000000):
    path=Path(name)
    ensure(not path.is_symlink() and path.is_file() and 0<path.stat().st_size<=limit,'Check local input '+name)
    return json.loads(path.read_text(encoding='utf-8-sig'),object_pairs_hook=unique)

def short(s,n):
    ensure(isinstance(s,str) and s==s.strip() and 0<len(s)<=n and not re.search(r'[\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069]',s),'Check label length and characters')
    return s

def page_url(value):
    short(value,1500)
    u=urlsplit(value)
    ensure(value.startswith('https://') and re.fullmatch(r'(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}',u.netloc.lower())
           and not re.search(r'[?#\s<>"\\]|%(?![a-fA-F0-9]{2})',value)
           and not re.search(r'[?#\\\x00-\x1f%]|(?:^|/)\.{1,2}(?:/|$)|/:\w:/',unquote(u.path))
           and re.fullmatch(r'(?i)/(?:[^/]+/)*[^/]+\.(aspx|html?)',u.path)
           and not re.search(r'(?i)/(_layouts|forms)/',u.path),
           'Use canonical HTTPS page addresses only, without queries, fragments, documents or view links')

def validate(site):
    ensure(isinstance(site,dict) and set(site)=={'name','theme','pages'},'Supply name, theme and pages')
    short(site['name'],50)
    ensure(site['theme'] in ('indigo','teal','plum'),'Choose indigo, teal or plum')
    pages=site['pages']
    ensure(isinstance(pages,list) and 2<=len(pages)<=12,'Plan 2 to 12 pages')
    seen=set();labels=set();sources=set();targets=set()
    for i,p in enumerate(pages):
        ensure(isinstance(p,dict) and {'file','label','parent','purpose'}<=p.keys()<=
               {'file','label','parent','purpose','source','target'},'Check page fields')
        f=short(p['file'],70)
        ensure(re.fullmatch('[A-Za-z][A-Za-z0-9-]*[.]html',f) and
               not re.fullmatch(r'(?i)(con|prn|aux|nul|com[0-9]|lpt[0-9])\.html',f)
               and f.lower() not in {x.lower() for x in seen},'Use unique Windows-safe HTML filenames')
        label=short(p['label'],36).casefold()
        ensure(label not in labels,'Duplicate navigation label')
        short(p['purpose'],240)
        ensure((p['parent'] is None if i==0 else p['parent'] in seen),'Home comes first. Every child needs an earlier parent.')
        for key,values in [('source',sources),('target',targets)]:
            if key in p:
                page_url(p[key])
                ensure(p[key].casefold() not in values,'Duplicate page URL')
                values.add(p[key].casefold())
        labels.add(label);seen.add(f)
    ensure(len(targets) in (0,len(pages)),'Set confirmed targets for all pages or omit all targets')
    for p in pages:
        if 'target' in p:
            ensure(p['target'].casefold() not in sources or p['target']==p.get('source'),'Target conflicts with another original page')
    return site

def address(page):
    return page.get('target',page['file'])

if __name__=='__main__':
    plan=validate(load('brief.json'))
    raw=json.dumps(plan,indent=2,ensure_ascii=False).encode('utf-8')
    with Path('site.json').open('xb') as out:
        out.write(raw)
    print('Validated',len(plan['pages']),'pages')

"""Build the whole reader folder in memory before creating the single archive."""
import json
from html import escape
from io import BytesIO
from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED
from siteplan import load,validate,ensure,address
from render import build
from controls import key,facets
from link_core import parse_html

def mast(site,page,by_file):
    tabs=[]
    for item in site['pages']:
        current=' aria-current="page"' if item==page else ''
        tabs.append(f'<a href="{escape(address(item))}"{current}>{escape(item["label"])}</a>')
    parent=page['parent']
    trail=[]
    while parent:
        up=by_file[parent]
        trail.insert(0,f'<a href="{escape(address(up))}">{escape(up["label"])}</a>')
        parent=up['parent']
    back=''
    if trail:
        trail.append(f'<span aria-current="page">{escape(page["label"])}</span>')
        back='<div class="crumbs" role="navigation" aria-label="Breadcrumb">'+'<span aria-hidden="true">/</span>'.join(trail)+'</div>'
    return (f'<div class="mast"><div class="sitebar"><div class="identity">{escape(site["name"])}</div>'
            f'<div class="destinations" role="navigation" aria-label="Site pages">{"".join(tabs)}</div></div>{back}</div>')

def page_defaults(page,content):
    if not page['parent']:
        return 'home'
    cards=[c for g in content['groups'] for c in g['cards']]
    if sum(bool(c.get('steps')) for c in cards)*2>=len(cards):
        return 'procedure'
    if len(cards)>=8:
        return 'directory'
    return 'services'

def search_index(site,content):
    # Only public-facing search fields for the common reader audience.
    remote=[]
    for i,p in enumerate(site['pages'][1:],1):
        data=content[p['file']]
        j=0
        for group in data['groups']:
            for c in group['cards']:
                terms=[data['title'],data.get('accent',''),group['name'],*c.get('aliases',[])]
                terms.extend(link['label'] for link in c.get('links',[]))
                tokens=' '.join(c.get('body',[])+c.get('steps',[])).lower().split()
                terms.extend(sorted(set(tokens)))
                remote.append([i,key(c),c['title'],c['summary'],' '.join(terms),facets(c)])
                j+=1
    return escape(json.dumps(remote,ensure_ascii=False,separators=(',',':')))

def generate(site,content):
    by_file={p['file']:p for p in site['pages']}
    ensure(isinstance(content,dict) and content.keys()==by_file.keys(),'Supply one content entry for every planned filename')
    paths={name:address(p) for name,p in by_file.items()}
    routes={p['source']:address(p) for p in site['pages'] if 'source' in p}
    home=next(iter(by_file))
    opts=content[home].get('appearance',{})
    catalog=search_index(site,content) if opts.get('siteSearch',True) and opts.get('search',True) else ''
    result=BytesIO()
    size=0; total=0; actions=0
    with ZipFile(result,'w',ZIP_DEFLATED) as z:
        for name,p in by_file.items():
            raw,cards,links=build(content[name],paths,routes,mast(site,p,by_file),site['theme'],page_defaults(p,content[name]),catalog if name==home else '')
            rows=[]
            parse_html(raw,rows,name)
            ensure(all(row['url'] in paths.values() or row['state']=='candidate' for row in rows),'Check internal destinations')
            ensure([row['url'] for row in rows[:len(paths)]]==list(paths.values()),'Navigation mismatch')
            size+=len(raw);total+=cards;actions+=links
            ensure(size<=40000000,'Split large site into smaller groups')
            z.writestr('Upload/'+name,raw)
    return result.getvalue(),len(paths),total,actions,size

def package(site,content):
    raw,count,total,actions,size=generate(site,content)
    with Path('site-upload.zip').open('xb') as out:
        out.write(raw)
    print(count,'pages,',total,'cards,',actions,'card links,',size,'HTML bytes')

if __name__=='__main__':
    package(validate(load('site.json')),load('pages.json',12000000))

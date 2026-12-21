"""Offline structural checks. No extraction, browser or requests."""
from html.parser import HTMLParser
from pathlib import Path
from zipfile import ZipFile
from collections import Counter
import json,re

def check(ok,reason):
    if not ok:
        raise ValueError(reason)

class Page(HTMLParser):
    def __init__(self,name,data):
        super().__init__()
        self.name=name
        self.errors=[]
        self.warnings=[]
        self.tags=Counter()
        self.ids=set()
        self.refs=set()
        self.nav=[]
        self.here=[]
        self.menu=False
        self.crumbs=False
        self.role=''
        self.language=''
        self.theme=''
        self.search=False
        self.mode='standard';self.style='default';self.layout=[];self.index=None;self.keys=[];self.tags_by_card=[]
        self.cards=[]
        self.caption=None
        self.detail_ids=[]
        self.site=''
        self.identity=False
        self.in_link=False
        self.link_words=''
        self.heading=False
        self.heading_text=''
        self.text=data.decode('utf-8-sig')
        self.feed(self.text)
        self.close()
        self.evaluate()

    def handle_starttag(self,tag,attrs):
        a={k:v or '' for k,v in attrs}
        self.tags[tag]+=1
        css=a.get('class','').split()
        if 'tile' in css:
            self.keys.append(a.get('data-key',''))
            if a.get('id')!='task-'+self.keys[-1]:self.errors.append('Task anchor differs from ID')
            try:self.tags_by_card.append(json.loads(a.get('data-tags','{}')))
            except ValueError:self.errors.append('Invalid filter tags')
        if 'id' in a:
            if not a['id'] or a['id'] in self.ids:self.errors.append('Missing or duplicate ID')
            self.ids.add(a['id'])
        for attr in ('aria-labelledby','aria-controls','aria-describedby'):
            self.refs.update(a.get(attr,'').split())
        if tag=='html':self.language=a.get('lang','')
        if tag=='body':
            self.mode=a.get('data-mode','standard')
            self.style=a.get('data-style','default')
            if self.mode not in ('standard','creative','custom'):self.errors.append('Unknown design mode')
        if tag=='section' and 'data-id' in a:
            self.layout.append(next((x for x in css if x!='chapter'),'standard'))
            if self.mode!='standard' and self.layout[-1] not in ('grid','rows','feature','bento','editorial','split','rail','steps','tree'):self.errors.append('Unknown section composition')
        if tag=='body':self.theme=next((v for v in css if v in ('indigo','plum','teal')),'')
        if tag=='h1':self.heading=True
        if tag=='meta' and a.get('name')=='viewport' and 'width=device-width' in a.get('content',''):self.tags['responsive']+=1
        if tag=='img':
            if 'alt' not in a:self.errors.append('Add image alt text or mark decorative')
            if not a.get('src','').startswith(('data:image/png;base64,','data:image/jpeg;base64,')):self.errors.append('Check image source')
        if tag=='main':
            self.role=a.get('data-role','')
            self.search=a.get('data-search')=='1'
            if 'data-site' in a:
                try:self.index=json.loads(a['data-site'])
                except ValueError:self.errors.append('Unreadable site index')
        if tag=='div':
            if 'destinations' in css:self.menu=True
            if 'crumbs' in css:self.crumbs=True
            if 'identity' in css:self.identity=True
            if 'detail' in css:self.detail_ids.append(a.get('id'))
        if tag=='a':
            url=a.get('href','')
            self.in_link=True;self.link_words=''
            if not url or url=='#' or url.lower().startswith(('javascript:','data:')):self.errors.append('Missing or unsupported link destination')
            if self.menu:
                self.nav.append(url)
                if a.get('aria-current')=='page':self.here.append(url)
            if self.crumbs:self.tags['parents']+=1
            if a.get('target')=='_blank' and 'noopener' not in a.get('rel','').split():self.errors.append('Check new window protection')
        if tag=='button' and 'card' in css:self.cards.append([a.get('data-open',''),''])
        if tag=='strong' and self.cards:self.caption=self.cards[-1]
        if tag=='input' and a.get('id')=='find' and a.get('aria-label','').strip():self.tags['labeled']+=1
        if a.get('role')=='status':self.tags['status']+=1
        if tag=='dialog' and not (a.get('aria-labelledby') or a.get('aria-label')):self.errors.append('Name the dialog')
        if tag=='script' and 'src' in a:self.errors.append('Check external script')
        if tag in ('iframe','object','embed','form','base'):self.errors.append('Unexpected embedded or live component')
        if a.get('tabindex','').isdigit() and a.get('tabindex','0').strip('0'):self.warnings.append('Check keyboard order')

    def handle_data(self,text):
        if self.identity:self.site+=text
        if self.heading:self.heading_text+=text
        if self.caption is not None:self.caption[1]+=text
        if self.in_link:self.link_words+=text

    def handle_endtag(self,tag):
        if tag=='div':self.identity=self.menu=self.crumbs=False
        if tag=='h1':self.heading=False
        if tag=='strong':self.caption=None
        if tag=='a':
            if not self.link_words.strip():self.errors.append('Link without text')
            if self.link_words.strip().lower().rstrip(' ↗→') in ('here','click here','link','more'):self.warnings.append('Use a descriptive link label')
            self.in_link=False

    def evaluate(self):
        if not self.language:self.errors.append('Set document language')
        if self.tags['h1']!=1 or not self.heading_text.strip():self.errors.append('Provide one useful primary heading')
        if self.tags['main']!=1 or self.tags['title']!=1:self.errors.append('Check main landmark and page title')
        if not self.tags['responsive'] or '@media' not in self.text:self.errors.append('Check mobile viewport and responsive styles')
        if self.refs-self.ids:self.errors.append('Repair missing control targets')
        if ':focus-visible' not in self.text:self.warnings.append('Check visible focus styling')
        if self.search and not (self.tags['labeled'] and self.tags['status'] and {'find','clear','reset','results'}<=self.ids):self.errors.append('Check search label, feedback and recovery controls')
        if not self.cards:self.warnings.append('No task cards detected')
        if len(set(self.keys))!=len(self.cards) or any(not re.fullmatch('[a-z][a-z0-9-]{0,59}',k) for k in self.keys):self.errors.append('Check stable task IDs')
        if 'prefers-reduced-motion' not in self.text or 'forced-colors' not in self.text:self.warnings.append('Check motion and high contrast settings')
        if len(self.cards)>=12 and not self.search:self.warnings.append('Consider search for this long page')
        if any(not title.strip() or key!=str(i) for i,(key,title) in enumerate(self.cards)) or self.detail_ids!=['item'+str(i) for i in range(len(self.cards))]:self.errors.append('Check task names, order and detail targets')
        if len(set(t.strip().casefold() for _,t in self.cards))<len(self.cards):self.warnings.append('Distinguish repeated task titles')
        if not self.role:self.warnings.append('Unknown template. Review manually')

def inspect(pages):
    first=pages[0]
    if len(pages)>1:
        for i,p in enumerate(pages):
            if len(p.nav)!=len(pages) or p.nav!=first.nav or len(set(p.nav))!=len(pages) or p.here!=p.nav[i:i+1]:p.errors.append('Check shared menu and current page')
            if not p.site or (p.site,p.theme,p.language)!=(first.site,first.theme,first.language):p.errors.append('Check site name, theme and language consistency')
            if i and not p.tags['parents']:p.errors.append('Missing breadcrumb')
            if i and p.role in ('home','standard'):p.warnings.append('Confirm repeated homepage treatment')
            if i and p.search and len(p.cards)<5:p.warnings.append('Check whether this short page needs search')
            if i and p.index is not None:p.errors.append('Unexpected secondary site index')
        if first.index is not None:
            expected=[[i,key,title,tags] for i,p in enumerate(pages) if i for key,(_,title),tags in zip(p.keys,p.cards,p.tags_by_card)]
            if not isinstance(first.index,list) or any(not isinstance(row,list) or len(row)!=6 for row in first.index) or [row[:3]+[row[5]] for row in first.index]!=expected:first.errors.append('Check cross-page index order, coverage and titles')
    reports=[dict(file=p.name,mode=p.mode,style=p.style,sections=p.layout,role=p.role,tasks=len(p.cards),search='site' if p.index is not None else 'page' if p.search else 'off',errors=sorted(set(p.errors)),warnings=sorted(set(p.warnings))) for p in pages]
    return dict(status='fix' if any(p.errors for p in pages) else 'review' if any(p.warnings for p in pages) else 'static checks passed',pages=reports,
                manual=['Review section order, long text, tree branches, artwork and rail buttons','Check contrast, zoom, phone layout and visible focus','Test keyboard, assistive technology, search and navigation','Review all imagery, labels, audience and access in SharePoint','Run the independent Link Auditor'])

def run():
    a,b=Path('page.html'),Path('site-upload.zip')
    check(not a.is_symlink() and not b.is_symlink() and a.exists()!=b.exists(),'Provide one regular input')
    if a.exists():
        check(a.is_file() and 0<a.stat().st_size<10000000,'Check HTML size')
        pages=[Page(a.name,a.read_bytes())]
    else:
        check(b.is_file() and 0<b.stat().st_size<=45000000,'Check site ZIP size')
        with ZipFile(b) as z:
            names=z.namelist()
            check(2<=len(names)<=12 and len(set(n.casefold() for n in names))==len(names),'Check page count and names')
            check(all(re.fullmatch(r'Upload/[A-Za-z][A-Za-z0-9-]{0,64}\.html',i.filename) and 0<i.file_size<10000000 for i in z.infolist()) and sum(i.file_size for i in z.infolist())<=40000000,'Use the unchanged HTML upload ZIP')
            pages=[Page(n,z.read(n)) for n in names]
    report=inspect(pages)
    with Path('site-review.json').open('x',encoding='utf-8') as f:json.dump(report,f,indent=2)
    print(report['status'],len(pages),'pages')

if __name__=='__main__':
    run()

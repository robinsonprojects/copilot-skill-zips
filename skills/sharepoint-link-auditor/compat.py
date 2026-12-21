"""Static preflight only. Parses local bytes and never resolves a target."""
from html.parser import HTMLParser
from pathlib import Path
from zipfile import ZipFile
from urllib.parse import urlsplit
import json,re

class Preflight(HTMLParser):
    def __init__(self):
        super().__init__()
        self.findings=set()
        self.domains=set()
        self.inline=False
        self.styles=False
        self.keys=[]
        self.index=None
    def handle_starttag(self,tag,attrs):
        a={k:v or '' for k,v in attrs}
        if tag=='main' and 'data-site' in a:
            try:self.index=json.loads(a['data-site'])
            except ValueError:self.findings.add('Malformed site index')
        if 'tile' in a.get('class','').split():self.keys.append(a.get('data-key',''))
        if tag=='script':
            self.inline=True
            if 'src' in a:self.findings.add('External script outside self-contained profile')
        if tag=='style':self.styles=True
        if any(k.startswith('on') for k in a):self.findings.add('Inline event attribute')
        if tag in ('form','iframe','object','embed','base','link') or a.get('http-equiv','').lower()=='refresh':self.findings.add('Embedded, redirect or external resource')
        if 'src' in a and not (tag=='img' and a['src'].startswith(('data:image/png;base64,','data:image/jpeg;base64,'))):self.findings.add('Check source and hosting')
        if tag=='a':
            target=a.get('href','')
            if target.startswith('https://'):
                try:self.domains.add(urlsplit(target).hostname or 'unknown')
                except ValueError:self.findings.add('Invalid HTTPS link')
            elif not re.fullmatch(r'[A-Za-z][A-Za-z0-9-]*\.html(?:#[a-z0-9-]+)?|#[a-z0-9-]+',target):self.findings.add('Unresolved link or unsupported scheme')
    def handle_endtag(self,tag):
        if tag=='script':self.inline=False
        if tag=='style':self.styles=False
    def handle_data(self,data):
        if self.inline and re.search(r'\b(fetch|XMLHttpRequest|WebSocket|sendBeacon|localStorage|sessionStorage|indexedDB|eval)\b|document\.cookie',data):self.findings.add('Network, storage or dynamic script reference')
        if self.styles and re.search(r'@import|url\(\s*[^#]',data,re.I):self.findings.add('Review CSS dependencies')
def inspect(raw):
    page=Preflight()
    page.feed(raw.decode('utf-8-sig'));page.close()
    if not 0<len(raw)<10000000:page.findings.add('Check file size')
    if len(page.keys)!=len(set(page.keys)) or any(not re.fullmatch('[a-z][a-z0-9-]{0,59}',k) for k in page.keys):page.findings.add('Missing, duplicate or invalid task ID')
    return page

def mapping(pages):
    first=pages[0]
    if first.index is None:return []
    try:
        actual=[(r[0],r[1]) for r in first.index]
        expected=[(i,k) for i,p in enumerate(pages) if i for k in p.keys]
        if actual==expected:return []
    except (KeyError,IndexError,TypeError):pass
    return ['Search links do not match the final task IDs']

def run():
    a,b=Path('page.html'),Path('site-upload.zip')
    if a.is_symlink() or b.is_symlink() or a.exists()==b.exists():raise ValueError('Choose one regular input')
    def report(name,raw):
        p=inspect(raw)
        pages.append(p)
        return dict(file=name,bytes=len(raw),hosts=sorted(p.domains),review=sorted(p.findings),anchors=['#task-'+k for k in p.keys])
    pages=[]
    if a.is_file() and a.stat().st_size<=10000000:
        rows=[report(a.name,a.read_bytes())]
    elif b.is_file() and b.stat().st_size<=45000000:
        with ZipFile(b) as z:
            parts=z.infolist()
            if not (2<=len(parts)<=12 and len(set(i.filename.casefold() for i in parts))==len(parts) and all(re.fullmatch(r'Upload/[A-Za-z][A-Za-z0-9-]{0,64}\.html',i.filename) and 0<i.file_size<=10000000 for i in parts) and sum(i.file_size for i in parts)<=40000000):raise ValueError('Unexpected archive contents')
            rows=[report(i.filename,z.read(i)) for i in parts]
    else:raise ValueError('Missing or oversized input')
    issues=mapping(pages)
    result=dict(status='review' if issues or any(r['review'] for r in rows) else 'static checks passed',pages=rows,issues=issues,
        manual=['Check allowed domains and page permissions as a reader','Open copied links in a draft after upload and after revision','Test keyboard, phone, zoom, script execution and clipboard fallback in SharePoint','Review source freshness. No live data connection was tested.'])
    with Path('compatibility.json').open('x',encoding='utf8') as out:json.dump(result,out,indent=2)
    print(result['status'])
if __name__=='__main__':run()

"""Local link records. No HTTP client, browser or execution of page content."""
import json, re
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
from collections import Counter

def check(ok, msg):
    if not ok:
        raise ValueError(msg)

def read(path, limit=20000000):
    p=Path(path)
    check(not p.is_symlink() and p.is_file() and 0<p.stat().st_size<=limit, 'Expected a nonempty regular input within the size limit')
    return p.read_bytes()

def save(name, obj):
    raw=json.dumps(obj,indent=2,ensure_ascii=False,allow_nan=False).encode('utf8')
    check(len(raw)<=30000000,'Split large inventory into smaller batches')
    with Path(name).open('xb') as out:
        out.write(raw)
    print(json.dumps(obj['counts']))

def sensitive(s):
    for _ in range(3):
        if re.search(r'(?i)(?:^|[?&#;\s])(?:sig|signature|token|access_token|id_token|authkey|code|key|password|secret|auth|jwt|apikey|api_key|x-amz-signature|e|sastoken|client_secret|share|tempauth|guestaccesstoken)=|://[^/?#\s]*@|/:\w:/[gs]/',s):
            return True
        s=unquote(s)
    return False

def clean(s):
    value=' '.join(str(s or '').split())
    if sensitive(value) or re.search(r'(?i)^(?:javascript|data|vbscript):',value):
        return '[withheld]'
    return value[:350]

def classify(url):
    if not url:
        return 'missing'
    if sensitive(url):
        return 'sensitive'
    if len(url)>2048 or re.search(r'[\s\x00-\x1f\x7f<>"\\]|%(?![0-9a-fA-F]{2})',url) or re.search(r'[\x00-\x1f\\]',unquote(url)):
        return 'invalid'
    try:
        u=urlsplit(url)
    except ValueError:
        return 'invalid'
    if url.startswith('https://') and re.fullmatch(r'(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}',u.netloc.lower()):
        return 'candidate'
    if not u.scheme:
        return 'relative'
    if u.scheme in ('http','mailto','tel'):
        return 'unsupported'
    return 'unsafe'

def add(rows,label,target,section,place):
    check(len(rows)<10000,'Split input at 10000 link occurrences')
    url=(target or '').strip()
    state=classify(url)
    if state in ('sensitive','invalid','unsafe'):
        url=''
    doc=unquote(urlsplit(url).path.split('/')[-1]) if state=='candidate' else ''
    rows.append(dict(id=len(rows)+1,label=clean(label) or 'Unlabeled link',url=url,
                     section=clean(section),location=clean(place),state=state,
                     file=clean(doc) if re.search(r'\.[a-z0-9]{2,6}$',doc,re.I) else ''))

def counts(rows):
    hist=Counter(r['url'] for r in rows if r['state']=='candidate')
    return dict(occurrences=len(rows),candidate_occurrences=sum(hist.values()),unique_https=len(hist),
                duplicate_occurrences=sum(hist.values())-len(hist),held=len(rows)-sum(hist.values()))

class Links(HTMLParser):
    def __init__(self,rows,source):
        super().__init__(convert_charrefs=True)
        self.rows=rows
        self.source=source
        self.heading=''
        self.title=None
        self.active=None
        self.skip=0
        self.notes=set()

    def finish(self):
        if self.active:
            tag,label,words,target,position=self.active
            add(self.rows,label or ''.join(words),target,self.heading,position)
            self.active=None

    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag in ('script','style','template','noscript'):
            self.skip+=1
        if self.skip:
            return
        if tag in ('iframe','object','embed','base','form'):
            self.notes.add('Check embedded content, forms or base URLs manually.')
        if re.fullmatch('h[1-6]',tag):
            self.title=[]
        if tag in ('a','area') or (tag=='button' and (a.get('data-href') or a.get('data-url') or 'onclick' in a)):
            self.finish()
            dest=a.get('href') if tag!='button' else a.get('data-href') or a.get('data-url')
            self.active=(tag,a.get('aria-label') or a.get('alt') or '',[],dest,self.source+' line '+str(self.getpos()[0]))
            if tag=='area':
                self.finish()
        if self.active and tag=='img':
            self.active[2].append(a.get('alt') or a.get('title') or '')
    def handle_endtag(self,tag):
        if tag in ('script','style','template','noscript'):
            self.skip=max(0,self.skip-1)
            return
        if self.skip:
            return
        if self.active and tag==self.active[0]:
            self.finish()
        if self.title is not None and re.fullmatch('h[1-6]',tag):
            self.heading=clean(''.join(self.title))
            self.title=None
    def handle_data(self,s):
        if not self.skip:
            if self.active:
                self.active[2].append(s)
            if self.title is not None:
                self.title.append(s)

def parse_html(data, rows, source):
    html=data.decode('utf-8-sig')
    check('<' in html and '>' in html,'Expected HTML markup')
    parser=Links(rows,source)
    parser.feed(html)
    parser.close()
    parser.finish()
    if parser.skip:
        parser.notes.add('Unclosed markup. Check source manually.')
    return sorted(parser.notes)

"""Site edition of the card renderer. Same page structure with validated internal links."""
from link_core import classify
import html
from controls import controls,extra
from creative import design,section,finish
import re
from pathlib import Path
from urllib.parse import urlsplit, unquote

def require(ok, message):
    if not ok:
        raise ValueError(message)

def keys(o, required, optional=''):
    require(isinstance(o, dict) and set(required.split()) <= o.keys()
            and o.keys() <= set((required+' '+optional).split()), 'Check fields for '+required)

def string(s, limit=120):
    require(isinstance(s, str) and 0 < len(s.strip()) <= limit and
            not re.search(r'[\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069]', s), 'Empty, long or invalid text')
    return html.escape(s.strip())

def items(v, high, low=0):
    require(isinstance(v, list) and low <= len(v) <= high, f'Expected {low} to {high} entries')
    return v

def hostname(h):
    require(isinstance(h, str) and len(h) <= 253 and
            re.fullmatch(r'(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}', h), 'Use an exact lowercase host')
    return h

def destination(url, hosts):
    require(isinstance(url,str) and len(url)<=2048 and url.startswith('https://')
            and not re.search(r'[\s\x00-\x1f\x7f<>"\\]|%(?![a-fA-F0-9]{2})',url), 'Use a stable HTTPS destination')
    u=urlsplit(url)
    require(u.netloc.lower() in hosts and not re.search(r'(?i)(?:^|[?&#;])(?:sig|signature|token|access_token|authkey|code|key|password|secret|auth|jwt|apikey|api_key|x-amz-signature|e)=|[\x00-\x1f\\]',unquote(url)),
            'Check allowed hosts and replace temporary, signed or unsafe links')
    return string(url,2048)

icons=dict(book='📖', calendar='📅', tools='🛠️', laptop='💻', search='🔍', file='📄',
           folder='📁', mail='✉️', chat='💬', pin='📌', key='🔑', compass='🧭', clock='⏰',
           people='👥', check='✅', idea='💡', chart='📊', building='🏢', travel='🧳', gear='⚙️')


# Shared reader presentation. Only the trusted template is transformed.
def expect(ok, msg):
    if not ok:
        raise ValueError(msg)

def picture(spec, kind):
    import base64, io
    expect(isinstance(spec,dict) and set(spec)=={'file','alt'},'Use file and alt for each supplied image')
    name,alt=spec['file'],spec['alt']
    expect(isinstance(name,str) and re.fullmatch(r'asset-[A-Za-z0-9_-]{1,60}\.(png|jpg|jpeg)',name),
           'Use a local asset- name and a lowercase PNG or JPEG extension')
    expect(isinstance(alt,str) and len(alt)<=200 and not re.search(r'[\x00-\x1f]',alt),'Check image description')
    path=Path(name)
    expect(not path.is_symlink() and path.is_file() and 0<path.stat().st_size<=6000000,'Supply the requested image in the work folder, at most 6 MB')
    try:
        from PIL import Image,ImageOps
    except ImportError:
        raise ValueError('Image support is unavailable here. Keep the design and request an image-enabled run.') from None
    fmt='PNG' if name.endswith('.png') else 'JPEG'
    with Image.open(path,formats=[fmt]) as im:
        expect(im.width*im.height<=16000000 and getattr(im,'n_frames',1)==1,'Use one still image at most 16 megapixels')
        rgb=ImageOps.exif_transpose(im).convert('RGBA' if fmt=='PNG' else 'RGB')
        rgb.info.clear()
        buf=io.BytesIO()
        rgb.save(buf,format=fmt,quality=93)
    expect(buf.tell()<=4500000,'Use a smaller image to stay within the embedded file limit')
    encoded=base64.b64encode(buf.getvalue()).decode('ascii')
    label=html.escape(alt).replace('@','&#64;')
    return f'<img class="{kind}" alt="{label}" src="data:image/{fmt.lower()};base64,{encoded}">'

def adjust_color(value):
    expect(isinstance(value,str) and re.fullmatch('#[0-9A-Fa-f]{6}',value),'Use a six-digit hex color')
    return tuple(int(value[i:i+2],16) for i in (1,3,5))

def mix(color,weight,end=255):
    return '#'+''.join(f'{round(v*weight+end*(1-weight)):02x}' for v in adjust_color(color))

def lightness(value):
    ch=[v/255 for v in adjust_color(value)]
    values=[x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in ch]
    return sum(a*b for a,b in zip(values,[.2126,.7152,.0722]))

def ink(value):
    for i in range(100,-1,-5):
        shade=mix(value,i/100,0)
        if lightness(shade)<=.135:
            return shade

def appearance(tpl,opts,theme):
    expect(isinstance(opts,dict),'Provide an appearance object')
    if not opts:
        return tpl
    modes={'header':('waves','plain','gradient','solid','bands','photo','split'),
           'align':('left','center'),'layout':('cards','list'),'font':('system','humanist','serif','classic'),
           'details':('dialog','inline'),'focus':('center','top','bottom','left','right')}
    bounds={'width':(540,1920),'columns':(1,6),'gap':(6,48),'padding':(8,44),'radius':(0,36),
            'headerPadding':(8,120),'heroHeight':(0,640),'cardHeight':(0,420),'titleSize':(26,96),
            'textSize':(15,22),'searchWidth':(240,1300),'imageHeight':(48,440),'logoWidth':(32,360),
            'readerWidth':(420,1100)}
    switches={'search','shortcuts','filters','sticky','icons','backToTop','shadows','suggestions','expandable','badges','siteSearch'}
    colors={'primary','secondary','background','surface','headerColor'}
    for k,v in opts.items():
        if k in modes:
            expect(v in modes[k],'Unsupported '+k)
        elif k in bounds:
            low,high=bounds[k]
            expect(type(v) is int and low<=v<=high,'Out of range '+k)
        elif k in switches:
            expect(type(v) is bool,'Expected a boolean for '+k)
        elif k in colors:
            adjust_color(v)
        else:
            expect(k in ('logo','image'),'Unknown appearance field')
    get=opts.get
    head=get('header','waves')
    expect(('image' in opts)==(head in ('split','photo')),'Choose split or photo with exactly one supplied header image')
    expect('headerColor' not in opts or head not in ('photo','bands','gradient','plain'),'Use a solid, waves or split header with headerColor')
    css=['@media print{header,header h1,header h1 span,header p,.card,.tile,.summary,.detail,.detail a,main h2,footer{color:black!important;background:white!important}header:after{display:none}}']
    rule=css.append
    if head!='waves':
        tpl=re.sub(r'<svg aria-hidden="true".*?</svg>','',tpl,count=1,flags=re.S)
    if 'primary' in opts or 'secondary' in opts or head in ('bands','gradient','solid'):
        pair={'teal':('#006454','#126378'),'plum':('#772f76','#853464')}.get(theme,('#234cb9','#7640de'))
        raw=get('primary',pair[0]);end=get('secondary',raw if 'primary' in opts else pair[1])
        main,second=ink(raw),ink(end)
        rule('html body,body[class]{--blue:'+main+';--start:'+main+';--end:'+second+';--pale:'+mix(raw,.09)+';--left:'+mix(raw,.13)+';--right:'+mix(end,.13)+';--brand:'+raw+';--finish:'+end+'}')
        rule('header{background:linear-gradient(110deg,var(--left),#fff 50%,var(--right))}header svg stop:first-child{stop-color:var(--brand)}header svg stop:last-child{stop-color:var(--finish)}h1 span{color:var(--blue);background:none}#quick button:first-child,#reset{background:var(--blue);border-color:var(--blue)}#quick button:hover,#reset:hover,dialog button:hover{background:var(--end);color:white}nav button[aria-pressed=true],nav button:hover{border-color:var(--blue)}.identity:before{background:linear-gradient(115deg,var(--brand),var(--finish))}.tile:hover{border-color:var(--blue)}:focus-visible,.search:focus-within{outline-color:var(--blue)}')
    if head=='plain':
        rule('header{background:white}')
    if head=='bands':
        rule('header{background:linear-gradient(116deg,transparent 74%,var(--right) 74% 85%,transparent 85%),linear-gradient(116deg,var(--left) 18%,#ffffff 18% 84%,var(--left) 84%)}')
    if head=='solid' or 'headerColor' in opts:
        color=get('headerColor',get('primary','#183352'))
        rule('header{background:'+color+'}')
        rule('header h1,header h1 span,header p,body[data-mode] header .eyebrow{background:none;color:'+('#fff' if lightness(color)<.18 else '#090d14')+'}')
    if head in ('photo','solid') or 'headerColor' in opts:
        rule('header :focus-visible,header .search:focus-within{outline:3px solid white;box-shadow:0 0 0 7px #121c31}')
    if head=='waves' and 'headerColor' in opts:
        rule('header svg{opacity:.18}')
    if 'logo' in opts:
        tpl=tpl.replace('<h1>',picture(opts['logo'],'logo')+'<h1>',1)
        rule('.logo{width:min(100%,'+str(get('logoWidth',140))+'px);height:auto;max-height:140px;object-fit:contain;display:block;margin:0 auto 14px}')
    if 'image' in opts:
        img=picture(opts['image'],'hero-art')
        rule('.hero-art{object-position:'+get('focus','center')+';object-fit:cover;display:block;width:100%}')
        if head=='photo':
            tpl=tpl.replace('<header>','<header>'+img,1)
            rule('header{background:#14213d}.hero-art{position:absolute;inset:0;height:100%;z-index:-2}header:after{content:"";position:absolute;inset:0;z-index:-1;background:#081426b8}header h1,header h1 span,header p{background:none;color:white}header .tools{position:relative}')
        else:
            tpl=tpl.replace('<header>','<header><div class="split"><div class="copy">',1).replace('</header>','</div>'+img+'</div></header>',1)
            rule('.split{display:grid;grid-template-columns:1.35fr 1fr;align-items:center;gap:clamp(20px,3vw,56px);margin:auto;max-width:'+str(get('width',1120))+'px}.copy{min-width:0}.hero-art{height:'+str(get('imageHeight',280))+'px;border-radius:'+str(get('radius',16))+'px}@media(max-width:760px){.split{grid-template-columns:1fr}.hero-art{max-height:200px}}')
    if 'align' in opts and get('align')=='left':
        rule('header{text-align:left}header h1,header p,header .search,header .logo,header #quick:not(:empty){margin-left:0}header #quick{justify-content:flex-start}.logo{object-position:left}header{padding-inline:max(18px,calc((100% - '+str(get('width',1120))+'px)/2))}')
    if 'width' in opts:
        rule('main,footer,.sitebar{max-width:'+str(get('width')+48)+'px}')
    for key,selector,prop in [('gap','ul','gap'),('cardHeight','.card','min-height'),('heroHeight','header','min-height'),('headerPadding','header','padding-block'),('radius','.tile,.card,dialog','border-radius'),('searchWidth','.search','max-width'),('padding','.card','padding')]:
        if key in opts:
            rule(selector+'{'+prop+':'+str(opts[key])+'px}')
    if 'readerWidth' in opts:
        rule('dialog{max-width:min('+str(opts['readerWidth'])+'px,94vw)}')
    if 'font' in opts:
        font={'system':'system-ui,sans-serif','humanist':'Calibri,"Segoe UI",sans-serif','serif':'Georgia,serif','classic':'Arial,sans-serif'}[get('font')]
        rule('body{font-family:'+font+'}')
    if 'textSize' in opts:
        rule('html,body{font-size:'+str(get('textSize'))+'px}')
    if 'titleSize' in opts:
        size=get('titleSize')
        rule('h1{font-size:clamp('+str(min(size,32))+'px,6vw,'+str(size)+'px)}')
    for key,selector in [('background','body'),('surface','.tile,.card')]:
        if key in opts:
            color=opts[key]
            rule(selector+'{background:'+color+'}')
            if lightness(color)<.18:
                rule(('main h2,footer,#status:not(:empty)' if key=='background' else '.card,.summary,.sign span,.detail,.detail a')+'{color:white}')
            else:
                rule(('main h2,footer,#status:not(:empty)' if key=='background' else '.card,.summary,.sign span,.detail,.detail a')+'{color:#070b10}')
    if 'columns' in opts or 'width' in opts or get('layout')=='list':
        cols=1 if get('layout')=='list' else get('columns',4)
        rule('main{container-type:inline-size}')
        rule('main ul[data-count],main ul{grid-template-columns:repeat('+str(cols)+',minmax(0,1fr))}')
        for n in range(cols-1,0,-1):
            rule('@container (max-width:'+str((205+get('gap',18))*(n+1)-get('gap',18)-1)+'px){main ul[data-count],main ul{grid-template-columns:repeat('+str(n)+',minmax(0,1fr))}}')
        rule('@media(max-width:620px){main ul[data-count],main ul{grid-template-columns:1fr}}')
    if get('layout')=='list':
        rule('.card{display:grid;grid-template-columns:42px minmax(0,1fr);gap:2px 12px;position:relative;padding:'+str(get('padding',13))+'px}.sign{grid-row:1/3;margin:0;font-size:1.65rem}.sign span{position:absolute;right:14px;top:10px}.card strong{padding-right:30px}.summary{margin:0}')
    flags=' '.join('no-'+key for key in ('icons','filters') if not get(key,True))
    if flags:
        if '<body>' in tpl:
            tpl=tpl.replace('<body>','<body class="'+flags+'">',1)
        else:
            tpl=tpl.replace('<body class="','<body class="'+flags+' ',1)
    if not get('icons',True):
        rule('.sign{display:none}.card{grid-template-columns:1fr}.card strong{padding-right:0}')
    if not get('shadows',True):
        rule('.tile,.tile:hover,.tile:focus-within,.search{box-shadow:none}')
    for key,selector in [('search','.search'),('shortcuts','#quick'),('filters','nav.tools')]:
        if not get(key,True):
            rule(selector+'{display:none!important}')
    if not get('sticky',True):
        rule('nav.short{position:static}')
    if get('backToTop'):
        tpl=tpl.replace('</main>','<button id="top" class="tools">Back to top ↑</button></main>').replace("show('all');document.body", """one('#top').onclick=()=>{const h=one('h1');h.tabIndex=-1;h.focus({preventScroll:true});window.scrollTo(0,0)};
show('all');document.body""")
        rule('#top{background:white;color:var(--blue);text-decoration:underline;margin-bottom:22px;padding:12px;border-radius:8px}')
    if get('details')=='inline':
        rule('.ready .detail.expanded{display:block;padding:0 18px 16px}.ready .card{height:auto}.tile{align-self:start}.card[aria-expanded=true] strong{text-decoration:underline}.tile{scroll-margin-top:90px}')
        script="""let expanded;
function fold(){
 if(expanded){expanded.classList.remove('expanded');expanded.previousElementSibling.setAttribute('aria-expanded','false');expanded=null}
}
for(const t of all('[data-open]')){
 const box=document.getElementById('item'+t.dataset.open);
 t.removeAttribute('aria-haspopup');t.setAttribute('aria-controls',box.id);
 if(t.classList.contains('card'))t.setAttribute('aria-expanded','false');
 t.onclick=()=>{
  const close=box===expanded&&t.classList.contains('card');fold();
  if(close)return;
  if(!t.classList.contains('card')){clearFacets();query.value='';show('all')}
  reveal(box);expanded=box;box.classList.add('expanded');const card=box.previousElementSibling;
  card.setAttribute('aria-expanded','true');card.focus({preventScroll:true});card.parentElement.scrollIntoView({block:'nearest'})
 };
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&expanded){const card=expanded.previousElementSibling;fold();card.focus()}});
"""
        tpl=tpl[:tpl.index('let opener;')]+script+tpl[tpl.index('reader.onclose='):].split('opener.focus()};',1)[1]
    rule('.tile:focus-within{outline:3px solid #537cbb;outline-offset:2px}')
    return tpl.replace('</style>','\n'+'\n'.join(css)+'\n</style>',1)


def prepared(data, default_role):
    """Fill missing settings only. Explicit choices win."""
    role=data.get('layoutRole',default_role)
    require(role in ('home','hub','directory','procedure','faq','support','services','standard'),'Choose a supported layoutRole')
    raw=data.get('appearance',{})
    require(isinstance(raw,dict),'Provide appearance as an object')
    groups=items(data['groups'],12,1)
    total=sum(len(items(g['cards'],24,1)) for g in groups)
    opts={}
    if role not in ('home','standard'):
        listing=role in ('procedure','directory','faq')
        opts=dict(header='plain',align='left',titleSize=36,headerPadding=16,search=total>=8,
                  shortcuts=False,filters=len(groups)>1 and total>=6,backToTop=total>=12)
        if listing:
            opts.update(layout='list',details='inline',gap=10,padding=15)
        if role=='hub':
            opts.update(header='gradient',titleSize=40,headerPadding=22,shortcuts=True)
        if role in ('faq','procedure'):
            opts.update(icons=False,width=920)
    if len(groups)>1 and total>=12:
        opts['expandable']=True
    opts.update(raw)
    return role,opts

def kind(link):
    hint=link.get('kind')
    require(hint in (None,'App','PDF','Word','Excel','PowerPoint','External'),'Check link kind')
    path=unquote(urlsplit(link['url']).path).lower()
    known={'pdf':'PDF','doc':'Word','docx':'Word','xls':'Excel','xlsx':'Excel','ppt':'PowerPoint','pptx':'PowerPoint'}.get(path.rsplit('.',1)[-1] if '.' in path.rsplit('/',1)[-1] else '')
    require(not known or hint in (None,known),'Link type conflicts with its extension')
    return known or hint or 'External'


def build(data, destinations, routes, banner, theme, default_role='standard', catalog=''):
    keys(data,'title intro groups','accent shortcuts hosts note appearance layoutRole ui address design')
    data,plan=design(data,default_role,True)
    role,opts=prepared(data,default_role)
    hosts={hostname(h) for h in items(data.get('hosts',[]),50)}
    title=string(data['title'],80)
    accent=string(data['accent'],60) if 'accent' in data else ''
    header=title+(' <span>'+accent+'</span>' if accent else '')
    nav=[]; sections=[]; lookup={}; seen=set(); links=0; photo_size=0
    for g, group in enumerate(items(data['groups'],12,1)):
        keys(group,'name cards','composition')
        name=string(group['name'],55)
        require(name.casefold() not in seen and name.casefold()!='all topics','Use distinct group names')
        seen.add(name.casefold())
        nav.append(f'<button data-group="{g}" aria-pressed="false">{name}</button>')
        cards=[]
        for card in items(group['cards'],24,1):
            keys(card,'title summary icon','body steps links image aliases id tags featured status stepsMode tip copy guide tabs gallery')
            label=string(card['title'],85)
            summary=string(card['summary'],230)
            icon=icons.get(card['icon']) if isinstance(card['icon'],str) else None
            require(icon and label.casefold() not in lookup,'Check icon or repeated card title')
            paragraphs=''.join('<p>'+string(x,1400)+'</p>' for x in items(card.get('body',[]),10))
            steps=''.join('<li>'+string(x,600)+'</li>' for x in items(card.get('steps',[]),15))
            actions=[]
            for link in items(card.get('links',[]),10):
                if 'page' in link:
                    keys(link,'label page')
                    require(link['page'] in destinations,'Unknown internal page')
                    url=html.escape(destinations[link['page']])
                    attrs=''; mark='→'
                elif link.get('url') in routes:
                    keys(link,'label url')
                    url=html.escape(routes[link['url']])
                    attrs=''; mark='→'
                else:
                    keys(link,'label url','kind')
                    require(classify(link['url'])=='candidate','Review external link before building')
                    url=destination(link['url'],hosts)
                    attrs=' target="_blank" rel="noopener noreferrer"'; mark='↗'
                actions.append(f'<a href="{url}"{attrs}>{string(link["label"])} {mark}</a>')
                if mark=='↗' and opts.get('badges',True):
                    actions[-1]=actions[-1].replace('<a href=',f'<a data-kind="{kind(link)}" href=',1)
                links+=1
            meta,stamp,additional=extra(card,picture)
            require(paragraphs or steps or actions or additional,'Card needs useful detail or a destination')
            number=len(lookup)
            lookup[label.casefold()]=(number,label)
            detail=paragraphs+('<ol>'+steps+'</ol>' if steps else '')+additional+''.join(actions)
            aliases=' '.join(string(term,60) for term in items(card.get('aliases',[]),12))
            alias_attr=f' data-aliases="{aliases}"' if aliases else ''
            photo=picture(card['image'],'card-art') if 'image' in card else ''
            photo_size+=len(photo)+len(additional)
            require(photo_size<10000000,'Use smaller images or split the page')
            cards.append(f'''<li class="tile" {meta}><button class="card"{alias_attr} data-open="{number}" aria-haspopup="dialog">
{photo}<span class="sign" aria-hidden="true">{icon}<span>→</span></span>
<strong>{label}</strong><span class="summary">{summary} {stamp}</span></button>
<div class="detail" id="item{number}">{detail}</div></li>''')
        sections.append(section(group,g,name,cards,plan,picture))
        require(sum(map(len,sections))<10000000,'Split large sections across pages')
    shortcuts=[]
    for x in items(data.get('shortcuts',[]),4):
        k=string(x,85).casefold()
        require(k in lookup,'Match each shortcut to one card title')
        n, label=lookup[k]
        button=f'<button data-open="{n}" aria-haspopup="dialog">{label}</button>'
        require(button not in shortcuts,'Duplicate shortcut')
        shortcuts.append(button)
    template=Path(__file__).with_name('template.html').read_text(encoding='utf-8')
    template=appearance(template,opts,theme)
    flags=f'data-role="{role}" data-expand="{int(opts.get("expandable",False))}" data-suggest="{int(opts.get("suggestions",True))}" data-search="{int(opts.get("search",True))}"'
    if 'address' in data:
        require('?' not in data['address'] and '#' not in data['address'],'Use a canonical page URL')
        flags+=' data-address="'+destination(data['address'],hosts)+'"'
    template=template.replace('<main>',f'<main {flags}>',1)
    if catalog and opts.get('siteSearch',True) and opts.get('search',True):
        template=template.replace('Search this page','Search all pages')
        template=template.replace('<main ', '<main data-site="@@catalog@@" ',1)
    if photo_size:
        style='.card:has(.card-art){display:flex;flex-direction:column}.card-art{display:block;object-fit:cover;width:100%;aspect-ratio:2/1;border-radius:6px;margin-bottom:12px}.card-art+.sign{display:none}.card:has(.card-art) strong{padding-right:0}'
        template=template.replace('</style>',style+'</style>',1)
    template=finish(template,plan)
    waves=''.join(f'<path d="M-20 {25+5*i} C200 {45+5*i} 210 {275-4*i} 480 {180-2*i} S850 {50+3*i} 1000 {137+i} S1220 {305-7*i} 1460 {58+5*i}"/>' for i in range(34))
    parts=dict(controls=controls(data),catalog=catalog,banner=banner,theme=theme,title=(title+' '+accent).strip(),heading=header,intro=string(data['intro'],220),
               waves=waves,shortcuts=''.join(shortcuts),nav=''.join(nav) if len(nav)>1 else '',
               sections=''.join(sections),note=string(data['note'],300) if 'note' in data else '')
    output=re.sub(r'@@([a-z]+)@@', lambda m:parts[m[1]], template).encode('utf-8')
    require(len(output)<10000000,'Split into smaller pages')
    return output,len(lookup),links


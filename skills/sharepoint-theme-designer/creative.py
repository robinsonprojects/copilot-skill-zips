"""Page-level design choices for both v6 renderers. Inputs never contain executable resources."""
from pathlib import Path
from controls import check, props, text, many

# Accent, secondary, canvas, heading treatment, alignment, corner radius, layout cycle, decorative artwork
STYLES={
 'minimal':('#144c93','#377dc7','#f6f7f9','plain','center',22,'feature rows','none'),
 'fluent':('#144bad','#5832a8','#f3f5fa','gradient','left',10,'grid rows','ribbons'),
 'bento':('#29419a','#6436bf','#f5f6fc','plain','left',24,'bento grid','orbit'),
 'editorial':('#9f3020','#694035','#fbf7ee','plain','left',0,'editorial rows','hills'),
 'enterprise':('#015475','#00614c','#f2f6f8','solid','left',6,'grid split','ribbons'),
 'glass':('#49389c','#066480','#f3f1fe','gradient','center',22,'grid rail','none'),
 'scandinavian':('#265646','#795235','#f4f4ed','plain','left',4,'split rows','hills'),
 'dashboard':('#104e81','#126657','#f0f4fa','solid','left',12,'rows grid','none'),
 'learning':('#51349c','#0d616e','#f6f5fc','gradient','left',16,'steps rail','orbit'),
 'photography':('#214b46','#70452e','#f9f7f3','photo','left',10,'feature split','none'),
 'bold':('#162036','#a83616','#fffdf6','solid','left',2,'rows feature','none'),
 'brand':('#184477','#005c68','#f7f9fc','solid','left',14,'grid rows','none')}
LAYOUTS={'grid','rows','feature','bento','editorial','split','rail','steps','tree'}
def design(data,role,site):
    cfg=data.get('design',{})
    props(cfg,'mode style art motion floating fullHeight kicker')
    mode=cfg.get('mode','standard')
    check(mode in ('standard','creative','custom'),'Choose standard, creative or custom')
    if mode=='standard':
        check(set(cfg)<={'mode'} and all('composition' not in g for g in data['groups']),'Use creative or custom for a style or composition')
        return data,None
    for flag in ('motion','floating','fullHeight'):
        if flag in cfg:check(type(cfg[flag]) is bool,'Use a Boolean design switch')
    role=data.get('layoutRole',role)
    check(isinstance(role,str),'Check role')
    entry=role in ('home','standard','hub')
    custom=mode=='custom'
    a=data.get('appearance',{})
    u=data.get('ui',{})
    check(isinstance(a,dict) and isinstance(u,dict))
    auto=('photography' if 'image' in a else 'dashboard' if u.get('panels') else
          'learning' if role=='procedure' else 'fluent' if role in ('directory','support','services') else
          'minimal' if role=='faq' else 'bento')
    style=cfg.get('style','brand' if custom else auto)
    check(isinstance(style,str) and style in STYLES,'Choose a catalog style')
    first,last,bg,head,align,radius,cycle,art=STYLES[style]
    if not entry:head,art,align='plain','none','left'
    if 'image' in a and not 'header' in a:head='photo' if style=='photography' else 'split'
    if head=='photo' and 'image' not in a and a.get('header','photo')=='photo':
        check(False,'Photography needs approved header artwork or an explicit alternative header')
    if style=='brand' and 'primary' not in a and 'style' in cfg:
        check(False,'Use an approved primary color for the brand style')
    if 'headerColor' in a and 'header' not in a:head='solid'
    if style=='brand':last=a.get('primary',first) if 'secondary' not in a else last
    opts=dict(primary=first,secondary=last,background=bg,header=head,align=align,radius=radius,
              headerPadding=(54 if style in ('minimal','photography','bold') else 32) if entry else 18,
              titleSize=(84 if style=='bold' else 60) if entry else 36,shadows=style in ('glass','fluent','bento'),
              icons=style in ('enterprise','fluent','brand','learning'),gap=16,columns=3)
    if style=='editorial':opts.update(font='serif')
    if style=='bold' and head=='solid' and a.get('header',head)=='solid':opts.update(headerColor='#ffe152')
    if style=='enterprise' and head=='solid' and a.get('header',head)=='solid':opts.update(headerColor='#07364c')
    if style=='dashboard' and head=='solid' and a.get('header',head)=='solid':opts.update(headerColor='#102e52')
    if style=='scandinavian':opts.update(font='humanist',gap=22)
    if style=='minimal':opts.update(width=1010,shadows=False)
    if style=='photography' and head=='photo' and a.get('header',head)=='photo':opts.update(heroHeight=420)
    if role in ('procedure','faq','directory'):opts.update(layout='list',details='inline',icons=False)
    opts.update(a)
    if 'headerColor' in a and opts['header'] in ('photo','split'):check(False,'Choose a solid header color or use artwork')
    if 'art' not in cfg and (opts['header'] in ('split','photo','waves') or opts['align']=='center' or 'header' in a):art='none'
    art=cfg.get('art',art)
    check(art in ('none','hills','orbit','ribbons'),'Choose a supported motif')
    check(art=='none' or opts['header'] in ('plain','solid','gradient','bands'),'Artwork needs a simple header')
    if 'kicker' in cfg:text(cfg['kicker'],56)
    ui={'sidebar':site and style=='dashboard','lift':cfg.get('motion',False),**u}
    if 'motion' in cfg:ui['lift']=cfg['motion']
    if opts.get('layout')=='list':cycle='steps' if role=='procedure' and style=='learning' else 'rows'
    if ('columns' in a and opts.get('layout')!='list') or a.get('layout')=='cards':cycle='grid'
    if not entry and role in ('support','services') and 'columns' not in a and a.get('layout')!='list':cycle='grid'
    settings=dict(mode=mode,style=style,cycle=cycle.split(),art=art,kicker=cfg.get('kicker'),
                  floating=cfg.get('floating',False),motion=cfg.get('motion',False),full=cfg.get('fullHeight',False),
                  colored='surface' in a,ink='light' if opts.get('header')=='solid' else 'auto',columns=opts['columns'],gap=opts['gap'])
    return dict(data,appearance=opts,ui=ui),settings

def section(group,index,heading,cards,plan,picture):
    if not plan:return f'<section data-id="{index}"><h2>{heading}</h2><ul>{"".join(cards)}</ul></section>'
    layout=group.get('composition',{})
    props(layout,'type intro columns sizes image levels')
    view=layout.get('type',plan['cycle'][index%len(plan['cycle'])])
    if 'type' not in layout and len(cards)<3 and view=='bento':view='feature'
    check(isinstance(view,str) and view in LAYOUTS,'Check section type')
    cols=layout.get('columns',plan['columns'])
    check(type(cols) is int and 1<=cols<=6,'Check column count')
    check('columns' not in layout or view=='grid','Section columns apply only to a grid')
    lead='<p class="deck">'+text(layout['intro'],300)+'</p>' if 'intro' in layout else ''
    if 'image' in layout:
        lead+=picture(layout['image'],'chapter-art')
    custom=layout.get('sizes')
    if 'sizes' in layout:check(view=='bento' and many(custom,len(cards),len(cards)),'Provide one size per bento tile')
    if 'levels' in layout:check(view=='tree','Levels require a tree')
    if view=='tree':
        levels=many(layout.get('levels'),len(cards),len(cards))
        check(levels[0]==0 and all(type(n) is int and 0<=n<=4 and (not i or n<=levels[i-1]+1) for i,n in enumerate(levels)),'Use ordered tree levels starting at 0')
    out=[]
    for i,tile in enumerate(cards):
        mark=''
        if view=='bento':
            size=custom[i] if custom else ('large' if i==0 and len(cards)>=4 else 'wide' if (i==0 or i%6==3) else 'normal')
            check(size in ('normal','wide','tall','large'),'Unknown tile size')
            mark=f' data-size="{size}"'
        if view=='tree':mark=f' data-depth="{levels[i]}" style="--depth:{levels[i]}"'
        if view in ('editorial','steps','rows','tree'):
            n=f'{i+1:02}' if view!='tree' else 'Level '+str(levels[i]+1)
            tile=tile.replace('<strong>',f'<span class="serial">{n}</span><strong>',1)
        out.append(tile.replace('<li class="tile"',f'<li class="tile"{mark}',1))
    gap=plan['gap']
    col=f' style="--columns:{cols};--space:{gap}px"' if 'columns' in layout or view=='grid' else ''
    return f'<section class="chapter {view}" data-id="{index}"{col}><div class="headnote"><h2>{heading}</h2>{lead}</div><ul>{"".join(out)}</ul></section>'

def illustration(kind):
    if kind=='hills':
        forms='<rect width="480" height="268" rx="8" fill="#d7e8dc"/><circle cx="329" cy="96" r="62" fill="#f6ae6e"/><path fill="#fbf0d7" d="M0 165Q130 34 264 139T480 118V268H0Z"/><path fill="#719d8e" d="M0 134Q128 91 220 175T480 129V268H0Z"/><path fill="#234c47" d="M0 226Q89 145 216 217Q362 264 480 171V268H0Z"/><path fill="none" stroke="#f1ce88" stroke-width="6" d="M77 268Q60 241 234 235T302 184"/>'
    elif kind=='orbit':
        forms='<circle cx="240" cy="134" r="126" fill="#d8ddff"/><circle cx="240" cy="134" r="81" fill="#4442aa"/><path fill="#a5e1d7" d="M240 53a81 81 0 0 1 0 162Z"/><ellipse cx="240" cy="134" rx="202" ry="48" fill="none" stroke="#6366ba" stroke-width="3" transform="rotate(-22 240 134)"/><circle cx="97" cy="218" r="27" fill="#ff9566"/><circle cx="393" cy="36" r="17" fill="#5985ec"/>'
    else:
        forms=''.join(f'<rect x="{55+i*57}" y="{42+abs(i-3)*12}" width="80" height="158" rx="35" fill="{v}" transform="rotate(28 {95+i*57} 130)"/>' for i,v in enumerate(['#bbcbfa','#6c98ef','#4448ba','#8a7ddd','#cdbafa','#82d7dc','#38afb3']))
    return '<svg class="motif" aria-hidden="true" viewBox="0 0 480 268">'+forms+'</svg>'

def finish(tpl,plan):
    if plan is None:return tpl
    flags=' '.join(k for k in ('floating','motion','full','colored') if plan[k])
    attrs=f'data-mode="{plan["mode"]}" data-style="{plan["style"]}" data-design="{flags}"'
    tpl=tpl.replace('<body', '<body '+attrs,1)
    if plan['kicker']:
        kicker=text(plan['kicker'],56).replace('@','&#64;')
        tpl=tpl.replace('<h1>',f'<div class="eyebrow">{kicker}</div><h1>',1)
    if plan['art']!='none':
        tpl=tpl.replace('<header>','<header><div class="spread"><div>',1).replace('</header>','</div>'+illustration(plan['art'])+'</div></header>',1)
    css=Path(__file__).with_name('composition.txt').read_text(encoding='utf8')
    js=Path(__file__).with_name('sections.js').read_text(encoding='utf8')
    return tpl.replace('</style>',css+'\n</style>',1).replace('function show(group){','function show(group){\n resetBranches();',1).replace('function reveal(box){','function reveal(box){\n revealBranch(box);',1).replace("show('all');document.body",js+"\nshow('all');document.body",1)

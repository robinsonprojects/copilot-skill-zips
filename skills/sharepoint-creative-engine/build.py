"""Build one new HTML document from approved local files, without network access."""
import json
import re
import sys
from html import escape
from pathlib import Path


def require(test, message):
    if not test:
        raise ValueError(message)


def read(name, limit):
    path = Path(name)
    require(not path.is_symlink() and path.is_file(), 'Missing or linked input: ' + name)
    require(path.stat().st_size <= limit, 'Input too large: ' + name)
    return path.read_text(encoding='utf-8-sig')


def unique(pairs):
    obj = dict(pairs)
    require(len(obj) == len(pairs), 'Duplicate property in experience.json.')
    return obj


def text(s, maximum):
    require(isinstance(s, str) and 0 < len(s) <= maximum and s.strip() == s
            and s.isprintable(), 'Use short, visible single-line labels without surrounding spaces.')
    return s


def color(value):
    require(isinstance(value,str) and re.fullmatch('#[0-9a-fA-F]{6}',value),'Use a six-digit hex color.')
    return value


def integer(v,low,high):
    require(type(v) is int and low<=v<=high,'Check numeric design limits.')


def raster(name):
    # Only a numbered, standalone copy expressly prepared for this publication.
    require(isinstance(name,str) and re.fullmatch(r'art[0-9]{2}\.(png|jpg|jpeg|webp)',name),
            'Use art01.png or a similar numbered image.')
    p=Path(name)
    require(not p.is_symlink() and p.is_file() and p.stat().st_nlink==1
            and 0<p.stat().st_size<=12000000,'Check the approved image copy and size.')
    try:
        from PIL import Image, ImageOps
    except ImportError:
        raise ValueError('Image builds need an approved Pillow runtime. Keep the original files private.')
    import base64
    from io import BytesIO
    with Image.open(BytesIO(p.read_bytes()),formats=['JPEG','PNG','WEBP']) as im:
        require(im.width*im.height<=16000000 and max(im.size)<=10000 and getattr(im,'n_frames',1)==1,
                'Use one still image up to 16 megapixels.')
        oriented=ImageOps.exif_transpose(im)
        oriented.thumbnail((2000,2000),Image.Resampling.LANCZOS)
        alpha='A' in oriented.getbands() or 'transparency' in oriented.info
        pixels=oriented.convert('RGBA' if alpha else 'RGB')
        pixels.info.clear()
        buf=BytesIO()
        fmt='PNG' if alpha or im.format=='PNG' else 'JPEG'
        pixels.save(buf,format=fmt,quality=90)
    return 'data:image/'+fmt.lower()+';base64,'+base64.b64encode(buf.getvalue()).decode('ascii')


def compose(d,fields,steps,metric,advice):
    allowed={'pages','finish','media','font','display','radius','width','paper','motion','badge'}
    require(type(d) is dict and {'pages','finish'}<=set(d)<=allowed,'Check design keys.')
    for k in ('font','display'):
        require(d.get(k,'sans') in ('sans','serif','mono','heavy','human','classic'),'Check typeface.')
    integer(d.get('radius',14),0,42)
    integer(d.get('width',1180),520,1800)
    color(d.get('paper','#ffffff'))
    require(d.get('motion','none') in ('none','rise','fade','slide'),'Check transition.')
    if 'badge' in d:text(d['badge'],45)
    media=d.get('media',{})
    require(type(media) is dict and len(media)<=24,'Use up to 24 visual assets.')
    for key,m in media.items():
        require(re.fullmatch('[a-z][a-z0-9-]{0,31}',key) and type(m) is dict,'Check artwork ID.')
        if m.get('alt')!='':text(m.get('alt'),220)
        if 'file' in m:
            require(set(m)=={'alt','file','approved'} and m['approved'] is True,
                    'Confirm audience approval for each image before embedding it.')
        else:
            require(set(m)=={'alt','paths','width','height'},'Check original drawing properties.')
            for k in ('width','height'):integer(m[k],1,4000)
            require(type(m['paths']) is list and 1<=len(m['paths'])<=160,'Check drawing shape count.')
            for shape in m['paths']:
                require(type(shape) is list and len(shape) in (2,4) and
                        re.fullmatch(r'[Mm][0-9MmLlHhVvCcSsQqTtAaZz., +\-]{1,2500}',text(shape[0],2501)),
                        'Use numeric path commands and colors only.')
                if shape[1]!='none':color(shape[1])
                if len(shape)==4:color(shape[2]);integer(shape[3],1,100)
    seen=set()
    def art(key):
        require(isinstance(key,str) and key in media,'Unknown artwork ID.')
        seen.add(key)
    def point(x,edge=0):
        require(type(x) is list and len(x)==2,'Supply x and y percentages.')
        for n in x:integer(n,edge,100-edge)
    require(type(d['pages']) is list and len(d['pages'])==len(steps),'Give every named step a layout.')
    count=0
    for page,step in zip(d['pages']+[d['finish']],steps+[None]):
        placed=[]
        def block(b,depth):
            nonlocal count
            count+=1
            require(count<=320 and depth<=8 and type(b) is dict,'Check layout depth and block count.')
            kinds=set(b)&{'items','copy','image','field','show'}
            require(len(kinds)==1,'Use one content type per block.')
            kind=kinds.pop()
            keys={kind,'bg','ink','pad','align','radius'}
            for k in ('bg','ink'):
                if k in b:color(b[k])
            integer(b.get('pad',0),0,96)
            integer(b.get('radius',0),0,64)
            require(b.get('align','left') in ('left','center','right'),'Check alignment.')
            v=b[kind]
            if kind=='items':
                keys|={'gap','columns','center'}
                require(type(v) is list and len(v)>0 and type(b.get('center',False)) is bool,'Check group contents.')
                integer(b.get('gap',16),0,72)
                cols=b.get('columns',[1])
                require(type(cols) is list and 1<=len(cols)<=6 and len(cols)<=len(v),'Check column count.')
                for x in cols:integer(x,1,12)
                for child in v:block(child,depth+1)
            elif kind=='copy':
                keys|={'role','size','font'}
                text(v,800)
                require(b.get('role','body') in ('body','title','tag','quote','caption') and
                        b.get('font','sans') in ('sans','serif','mono','heavy','human','classic'),'Check text role.')
                integer(b.get('size',16),14,112)
            elif kind=='image':
                keys|={'focus','ratio','fit'}
                art(v)
                point(b.get('focus',[50,50]))
                integer(b.get('ratio',100),25,500)
                require(b.get('fit','cover') in ('contain','cover'),'Check image fit.')
            elif kind=='field':
                keys|={'art','map','pins','look','columns'}
                require(step is not None and isinstance(v,str) and v in fields and fields[v]['step']==step,
                        'Place questions on their own step.')
                f=fields[v]
                integer(b.get('columns',1),1,6)
                require(b.get('look','plain') in ('plain','pill','line','tile','bubble'),'Check option style.')
                require(('map' in b)==('pins' in b) and not ('map' in b and 'art' in b),'Check pin mapping.')
                if 'art' in b or 'map' in b:
                    require(f['kind'] in ('cards','multi','scenario'),'Use images on selectable choices.')
                    if 'map' in b:
                        art(b['map'])
                        require(media[b['map']]['alt'] and type(b['pins']) is list and len(b['pins'])==len(f['choices']),
                                'Provide the scene description and one pin per choice.')
                        for pin in b['pins']:point(pin,6)
                        require(len(set(map(tuple,b['pins'])))==len(b['pins']),'Separate the pins.')
                    else:
                        require(type(b['art']) is list and len(b['art'])==len(f['choices']),'Give each option art.')
                        for key in b['art']:art(key)
                placed.append(v)
            else:
                require(v in ('answers','recommendation','metric','intro','title','step','progress'),
                        'Unknown display element.')
                if v in ('answers','recommendation'):
                    require(step is None and (v=='answers' or advice),'Use this element on results only.')
                if v=='metric':
                    keys.add('scale')
                    require(metric,'Define the calculation first.')
                    if 'scale' in b:integer(b['scale'],1,10**12)
                if v=='answers':placed.append(v)
            require(set(b)<=keys,'Unsupported block property.')
        block(page,0)
        expected=[k for k,f in fields.items() if f['step']==step] if step else ['answers']
        require(placed==expected,'Place every field once, in decision order, and one answers block on review.')
    require(seen==set(media),'Remove unused assets from the employee model.')
    total=0
    for m in media.values():
        if 'file' in m:
            m['src']=raster(m.pop('file'))
            del m['approved']
            total+=len(m['src'])
            require(total<=16000000,'Reduce total image size before embedding.')


def model():
    data = json.loads(read('experience.json', 450000), object_pairs_hook=unique)
    mandatory = {'title', 'intro', 'fields'}
    require(type(data) is dict and mandatory <= set(data) <= mandatory | {'appearance','metric','advice','style','design'}, 'Check top-level keys.')
    text(data['title'], 80)
    text(data['intro'], 180)
    style = data.setdefault('style','studio' if 'design' in data else None)
    colors = {'fluent':'#154a9e', 'learning':'#006966', 'minimal':'#503a85','studio':'#105245'}
    require(isinstance(style, str) and style in colors, 'Choose studio, fluent, learning or minimal.')
    appearance = data.get('appearance', {})
    require(type(appearance) is dict and set(appearance) <= {'primary'}, 'Only primary can be customized.')
    color = text(appearance.get('primary', colors[style]), 7)
    require(re.fullmatch('#[a-fA-F0-9]{6}', color), 'Use a six-digit hex color.')
    channels = [int(color[i:i+2], 16)/255 for i in (1, 3, 5)]
    linear = [c/12.92 if c <= .04045 else ((c+.055)/1.055)**2.4 for c in channels]
    light = sum(c*w for c, w in zip(linear, (.2126, .7152, .0722)))
    require(1.05/(light+.05) >= 4.5, 'Choose a darker accent for white text.')
    fields = data['fields']
    require(type(fields) is list and 1 <= len(fields) <= 12, 'Use 1 to 12 questions.')
    ids, steps, mapped = {}, [], []
    def bind(obj):
        if 'marker' not in obj:
            return
        token = text(obj['marker'], 14)
        require(re.fullmatch('TESTANSWER[1-9][0-9]{0,3}', token)
                and all(token != f['marker'] for f in mapped), 'Use distinct TESTANSWER markers.')
        mapped.append(obj)
    def condition(test, branch=False):
        require(type(test) is list and len(test)==2, 'A condition needs a field ID and answer.')
        source = ids.get(text(test[0],32))
        require(source and 'choices' in source and test[1] in source['choices']
                and (not branch or source['kind']!='rank'), 'Use an earlier choice and its exact label.')
    for f in fields:
        common = {'id','label','step','kind','required'}
        require(type(f) is dict and common <= set(f), 'Missing field properties.')
        key, kind = text(f['id'],32), text(f['kind'],12)
        require(re.fullmatch('[a-z][a-z0-9-]*',key) and key not in ids, 'Invalid or repeated field ID.')
        text(f['label'],120)
        step = text(f['step'],40)
        if not steps or steps[-1]!=step:
            require(step not in steps, 'Group questions for each step together.')
            steps.append(step)
        require(type(f['required']) is bool, 'Use a boolean for required.')
        if 'hint' in f: text(f['hint'],180)
        if 'when' in f: condition(f['when'],True)
        allowed = common | {'hint','when','marker'}
        if kind=='slider':
            props={'min','max','initial','unit'}
            allowed |= props
            require(props<=set(f) and all(type(f[k]) is int for k in ('min','max','initial'))
                    and 0<=f['min']<=f['initial']<=f['max']<=10000 and f['min']<f['max']
                    and f['required'], 'Check slider limits and starting value. Sliders must be required.')
            text(f['unit'],20)
        elif kind!='text':
            require(kind in ('cards','multi','rank','scenario','rating'), 'Unsupported control.')
            allowed.add('choices')
            opts=f.get('choices')
            require(type(opts) is list and 2<=len(opts)<=6 and
                    len(set(text(o,60).casefold() for o in opts))==len(opts), 'Use 2 to 6 distinct choices.')
            if kind=='rank':
                require(f['required'],'Rankings must be required.')
            if kind in ('multi','rank'):
                require(all(' | ' not in o and ' > ' not in o for o in opts),'Avoid list separators inside choices.')
            if kind in ('cards','multi') and 'icons' in f:
                allowed.add('icons')
                icons=f['icons']
                require(type(icons) is list and len(icons)==len(opts) and all(i in
                        ('pen','grid','chat','inbox','team','play') for i in icons), 'Check choice icons.')
            if kind=='scenario':
                allowed.add('feedback')
                notes=f.get('feedback')
                require(type(notes) is list and len(notes)==len(opts),'Give feedback for every option.')
                for note in notes: text(note,180)
            if kind in ('cards','scenario','rating') and 'points' in f:
                allowed.add('points')
                points=f['points']
                require(type(points) is list and len(points)==len(opts) and
                        all(type(n) is int and 0<=n<=100 for n in points),'Check approved choice points.')
        require(set(f)<=allowed, 'Unexpected field property.')
        ids[key]=f
        bind(f)
    if 'metric' in data:
        m=data['metric']
        spec={'label','inputs','op','factor','note'}
        require(type(m) is dict and spec<=set(m)<=spec|{'marker'},'Check metric keys.')
        text(m['label'],70)
        text(m['note'],220)
        require(m['op'] in ('sum','product') and type(m['factor']) in (int,float)
                and 0<m['factor']<=1000,'Check operation and factor.')
        terms=m['inputs']
        require(type(terms) is list and 1<=len(terms)<=12 and
                len(set(text(k,32) for k in terms))==len(terms),'Use distinct input IDs.')
        maximum=1 if m['op']=='product' else 0
        for key in terms:
            f=ids.get(key)
            require(f and 'when' not in f and f['required'] and ('points' in f or f['kind']=='slider'),
                    'Metrics need required unconditional sliders or scored choices.')
            top=f['max'] if f['kind']=='slider' else max(f['points'])
            maximum=maximum*max(1,top) if m['op']=='product' else maximum+top
        require(maximum<=10**12 and maximum*m['factor']<=10**12,'Use a smaller calculation.')
        bind(m)
    if 'advice' in data:
        a=data['advice']
        spec={'label','rules','fallback'}
        require(type(a) is dict and spec<=set(a)<=spec|{'marker'} and type(a['rules']) is list
                and 1<=len(a['rules'])<=12,'Check recommendation keys and rules.')
        text(a['label'],70)
        for rule in a['rules']+[a['fallback']]:
            keys={'result','detail'}
            require(type(rule) is dict and keys<=set(rule),'Give each result a title and detail.')
            text(rule['result'],70)
            text(rule['detail'],220)
            if rule is not a['fallback']:
                if 'answer' in rule:
                    condition(rule['answer'])
                    keys.add('answer')
                else:
                    keys.add('atLeast')
                    require('metric' in data and type(rule.get('atLeast')) in (int,float) and
                            0<=rule['atLeast']<=10**12,'Thresholds require a metric and valid number.')
            require(set(rule)==keys,'One condition per rule and none for fallback.')
        bind(a)
    require(1<=len(mapped)<=12,'Map 1 to 12 outputs to Forms, including chosen results.')
    if 'design' in data:
        compose(data['design'],ids,steps,'metric' in data,'advice' in data)
    return data,color,mapped


def decoded(value):
    # Markers, IDs and routing parameters in this workflow are strictly ASCII.
    return re.sub('%([0-9A-Fa-f]{2})', lambda m: chr(int(m[1], 16)), value)


def connection(fields):
    link = read('prefill.txt', 10000).strip()
    require(link.isascii() and link.isprintable() and ' ' not in link and '#' not in link,
            'Use one complete encoded response URL.')
    endpoint, sep, query = link.partition('?')
    valid = {'https://' + host + '/pages/responsepage.aspx'
             for host in ('forms.cloud.microsoft', 'forms.office.com', 'forms.office365.com')}
    require(sep and endpoint.lower() in valid, 'Use a full Microsoft Forms response link.')
    params = {}
    for pair in query.split('&'):
        key, sep, value = pair.partition('=')
        require(sep and key.lower() not in {name.lower() for name in params} and len(params) < 16,
                'Missing or duplicate URL key, or too many questions.')
        params[key] = decoded(value)
    form = params.pop('id', '')
    require(re.fullmatch('[A-Za-z0-9_+=./~-]{1,512}', form), 'Check the form identifier.')
    for name, allowed in [('origin', ('QRCode','Invitation','Link','Share','lprLink')), ('route',('shorturl',))]:
        if name in params:
            require(params.pop(name) in allowed, 'Unexpected routing value. Regenerate the link.')
    require(all(re.fullmatch('r[A-Za-z0-9_-]{8,64}', k) for k in params), 'Unexpected URL fields.')
    by_marker = {v:k for k, v in params.items()}
    require(len(params) == len(by_marker) and set(by_marker) == {f['marker'] for f in fields},
            'Expected exactly one matching marker per question. Check for extra, duplicate or missing values.')
    base = endpoint + '?id=' + form.replace('+','%2B').replace('=','%3D').replace('/','%2F')
    return base, [by_marker[f['marker']] for f in fields]


def build(mode):
    require(mode in ('preview','connected'), 'Choose preview or connected.')
    data, color, fields = model()
    if mode == 'connected':
        data['base'], keys = connection(fields)
        for field, key in zip(fields, keys):
            field['target'] = key
    for field in fields:
        field['mapped'] = True
        del field['marker']
    encoded = json.dumps(data, ensure_ascii=True, separators=(',', ':')).replace('<', r'\u003c')
    page = read('template.html', 100000)
    for token in ('@@ACCENT@@', '@@MODEL@@', '@@TITLE@@'):
        require(page.count(token) == 1, 'Check the original template.')
    page = re.sub('@@(?:ACCENT|MODEL|TITLE)@@', lambda match: {
        '@@TITLE@@': escape(data['title']), '@@ACCENT@@': color, '@@MODEL@@': encoded
    }[match.group()], page)
    filename = 'experience.html' if mode == 'connected' else 'preview.html'
    with Path(filename).open('x', encoding='utf-8', newline='\n') as stream:
        stream.write(page)
    print(filename, mode, len(fields), 'mapped values. Reader validation pending.')


if __name__ == '__main__':
    try:
        build(sys.argv[1] if len(sys.argv) == 2 else '')
    except FileExistsError:
        sys.exit('Existing output. Use a fresh folder.')
    except (UnicodeError, TypeError, SyntaxError, OverflowError, json.JSONDecodeError, RecursionError, OSError):
        sys.exit('Check local files, JSON format, UTF-8 encoding and permissions.')
    except ValueError as error:
        sys.exit(str(error) if str(error).endswith('.') else 'Check the full link and input files.')

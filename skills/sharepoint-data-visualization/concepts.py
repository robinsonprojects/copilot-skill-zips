from pathlib import Path
from io import BytesIO
from zipfile import ZipFile,ZIP_DEFLATED
from copy import deepcopy
import json
from controls import check,many,props
from creative import STYLES
from render import build,unique
def source():
    f=Path('page.json')
    check(f.is_file() and not f.is_symlink() and 0<f.stat().st_size<=5000000,'Use a regular page.json')
    return {'page.html':json.loads(f.read_text(encoding='utf-8-sig'),object_pairs_hook=unique)},None
def produce(pages,site):
    return build(pages['page.html'])[0],'page.html'

def run():
    pages,site=source()
    spec=Path('concepts.json')
    options=['bento','editorial','learning']
    check(not spec.is_symlink(),'Use a regular concepts.json')
    if spec.exists():
        check(spec.is_file() and spec.stat().st_size<=2500,'Check concepts file')
        options=many(json.loads(spec.read_text(encoding='utf8')),3,3)
    check(all(isinstance(x,str) and x in STYLES for x in options) and len(set(options))==3,'Choose three different styles')
    output=BytesIO()
    with ZipFile(output,'w',ZIP_DEFLATED) as result:
        for idx,style in enumerate(options):
            variant=deepcopy(pages)
            for i,obj in enumerate(variant.values()):
                props(obj.get('design',{}),'mode style art motion floating fullHeight kicker')
                obj['design']={'mode':'creative','style':style}
                # The explicit comparison request varies presentation but keeps assets, URLs, visibility and content.
                for g in obj['groups']:
                    comp=g.get('composition',{})
                    if comp.get('type')!='tree':
                        g['composition']={k:v for k,v in comp.items() if k in ('intro','image')}
                a=obj.get('appearance',{})
                keep={'logo','logoWidth','image','imageHeight','focus','search','siteSearch','shortcuts','filters','badges','suggestions','details','expandable','backToTop'}
                if style=='brand':keep.update(['primary','secondary','headerColor','surface','background','font'])
                obj['appearance']={k:v for k,v in a.items() if k in keep}
                if 'image' in a and style=='brand':obj['appearance'].pop('headerColor',None)
                if i and 'image' not in a:obj['appearance']['header']='plain'
            raw,name=produce(variant,site)
            prefix=chr(65+idx)+'-'+style+'/'
            if site:
                with ZipFile(BytesIO(raw)) as content:
                    for item in content.namelist():result.writestr(prefix+item,content.read(item))
            else:result.writestr(prefix+name,raw)
            result.writestr(prefix+('pages.json' if site else 'page.json'),json.dumps(variant if site else variant['page.html'],ensure_ascii=False,indent=2))
    with Path('design-concepts.zip').open('xb') as f:f.write(output.getvalue())
    print('Three owner previews. Preserve the original map, artwork and inventories for the final build.')
if __name__=='__main__':run()

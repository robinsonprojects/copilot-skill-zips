"""Audit the packaged pages against an independent plan and source inventories."""
from collections import Counter
from io import BytesIO
from zipfile import ZipFile
from link_core import Links,read,save,clean
from siteplan import validate,load,address,ensure
import compat
from audit import original,compare

class Page(Links):
    def __init__(self,data,name):
        super().__init__([],name)
        self.in_header=True
        self.current=False
        self.navigation=[]
        self.feed(data.decode('utf-8-sig'))
        self.close()
        self.finish()
        if self.skip or self.in_header:
            self.notes.add('Incomplete page markup')

    def handle_starttag(self,tag,attrs):
        if tag=='header' and not self.skip:
            self.finish()
            self.in_header=False
        super().handle_starttag(tag,attrs)
        if tag=='a' and not self.skip:
            self.current=dict(attrs).get('aria-current')=='page'

    def finish(self):
        if self.active:
            super().finish()
            if self.in_header:
                row=self.rows.pop()
                self.navigation.append([row['label'],row['url'],self.current])

def run():
    site=validate(load('site.json'))
    originals=load('originals.json',30000000)
    pages={p['file']:p for p in site['pages']}
    ensure(isinstance(originals,dict) and originals.keys()<=pages.keys(),'Check original inventory filenames')
    ensure(all(isinstance(o,dict) for o in originals.values()),'Each original must be a complete inventory')
    paths={name:address(p) for name,p in pages.items()}
    routes={p['source']:address(p) for p in pages.values() if 'source' in p}
    expected={'Upload/'+name for name in pages}
    anchors={};scanned=[];issues=[]; reports={}; total=Counter(pages_expected=len(pages),pages_checked=0,navigation_checked=0,
      mapped_expected=0,mapped_retained=0,mapped_occurrences=0,mapped_occurrences_retained=0,unchanged_https_retained=0,missing=0,unexpected=0,held_source=0,
      held_output=0,without_baseline=0,possible_redirects=0)
    with ZipFile(BytesIO(read('site-upload.zip',45000000))) as z:
        names=z.namelist()
        ensure(len(names)==len(set(names)) and len(names)<=24 and
               all(i.file_size<10000000 for i in z.infolist()) and sum(i.file_size for i in z.infolist())<=40000000,
               'Check archive duplicates and size')
        ensure(set(names)<=expected,'Unexpected archive member. Only planned HTML belongs in Upload.')
        for name,p in pages.items():
            member='Upload/'+name
            if member not in names:
                issues.append(name+' missing page')
                continue
            total['pages_checked']+=1
            scan=compat.inspect(z.read(member))
            scanned.append(scan)
            anchors[name]=['#task-'+k for k in scan.keys]
            if any('task ID' in x for x in scan.findings):issues.append(name+' check task IDs')
            page=Page(z.read(member),name)
            nav=[[clean(q['label']),paths[key],key==name] for key,q in pages.items()]
            up=p['parent']
            if b'data-role="' in z.read(member) or b'class="crumbs"' in z.read(member):
                chain=[]
                while up:
                    chain.insert(0,[clean(pages[up]['label']),paths[up],False])
                    up=pages[up]['parent']
                nav.extend(chain)
            elif up and up!=next(iter(pages)):
                nav.append([clean('← '+pages[up]['label']),paths[up],False])
            if page.navigation!=nav:
                issues.append(name+' wrong navigation, label, current page or parent')
            total['navigation_checked']+=len(page.navigation)
            src,notes=original(originals[name]) if name in originals else ([],True)
            if not any(r['state']=='candidate' for r in src):
                total['without_baseline']+=1
            mapped=[]
            for r in src:
                if r['state']=='candidate' and r['url'] in routes:
                    before=r['url']
                    r['url']=routes[before]
                    mapped.append(dict(id=r['id'],old=before,expected=r['url']))
            stale=[];broken=[]
            for r in page.rows:
                if r['url'] in paths.values():
                    r['state']='candidate'
                elif r['url'] in routes:
                    stale.append(r['id'])
                elif r['state']!='candidate':
                    broken.append(r['id'])
            if stale or broken:
                issues.append(name+' stale or unresolved action links')
            result=compare(src,page.rows,notes or page.notes)
            result.update(mapped=mapped,stale_ids=stale,unresolved_ids=broken,expected_navigation=nav,
                          actual_navigation=page.navigation,page_notes=sorted(page.notes))
            reports[name]=result
            if result['review']:
                issues.append(name+' review link differences, holds or coverage')
            old_mapped={r['expected'] for r in mapped}
            retained={x['url'] for x in result['targets'] if x['status']=='retained'}
            incoming=Counter(x['expected'] for x in mapped)
            outgoing=Counter(x['url'] for x in page.rows)
            total['mapped_occurrences']+=len(mapped)
            total['mapped_occurrences_retained']+=sum((incoming & outgoing).values())
            total['mapped_expected']+=len(old_mapped)
            total['mapped_retained']+=len(old_mapped & retained)
            total['unchanged_https_retained']+=len(retained-old_mapped)
            metrics=result['counts']
            total['missing']+=metrics['missing_unique']
            total['unexpected']+=metrics['unexpected_unique']
            total['held_source']+=metrics['source']['held']
            total['held_output']+=metrics['page']['held']
            total['possible_redirects']+=metrics['possible_changed_labels']
    if scanned:issues.extend(compat.mapping(scanned))
    save('site-audit.json',dict(anchors=anchors,counts=dict(total),issues=issues,pages=reports,
         scope='Static comparison. Destination totals are unique per page. Mapped relative routes count as eligible within page details. No live access tests.'))

if __name__=='__main__':
    run()

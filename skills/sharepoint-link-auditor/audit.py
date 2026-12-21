"""Compare static link occurrences, preserving full query strings and fragments."""
import json,compat
from collections import defaultdict
from link_core import read,save,add,counts,check,parse_html

def unique(pairs):
    obj=dict(pairs)
    check(len(obj)==len(pairs),'Duplicate JSON keys')
    return obj

def original(data=None):
    if data is None:
        data=json.loads(read('inventory.json',30000000).decode('utf-8-sig'),object_pairs_hook=unique)
    check(isinstance(data,dict) and data.get('version')==1 and isinstance(data.get('links'),list),'Use the original extractor inventory')
    rows=[]
    for i,r in enumerate(data['links'],1):
        check(isinstance(r,dict) and r.get('id')==i and all(isinstance(r.get(k),str) for k in ('url','label','section','location','state')),'Malformed original link')
        add(rows,r['label'],r['url'],r['section'],r['location'])
        new=rows[-1]
        if not r['url'] and r['state'] in ('unsafe','sensitive','invalid'):
            new['state']=r['state']
        check(new['state']==r['state'] and new['url']==r['url'],'Inconsistent link. Re-extract the source.')
    check(data.get('counts')==counts(rows),'Inventory counts differ. Re-extract the source.')
    return rows,bool(data.get('notes'))

def by_url(rows):
    result=defaultdict(list)
    for row in rows:
        if row['state']=='candidate':
            result[row['url']].append(row['id'])
    return result

def label_key(row):
    # Card Builder adds this decorative glyph after every outbound link.
    return row['label'].rstrip(' ↗→').casefold()

def compare(src,dst,review):
    old=by_url(src); new=by_url(dst)
    expected=old.keys(); actual=new.keys()
    labels=defaultdict(set)
    for r in dst:
        if r['state']=='candidate':
            labels[label_key(r)].add(r['url'])
    changed=[]
    for r in src:
        key=label_key(r)
        if r['state']!='candidate' or key in ('unlabeled link','[withheld]'):
            continue
        if labels.get(key) and r['url'] not in labels[key]:
            changed.append(r['id'])
    missing=sorted(expected-actual)
    extra=sorted(actual-expected)
    summary=dict(source=counts(src),page=counts(dst),unique_retained=len(expected & actual),
                 missing_unique=len(missing),unexpected_unique=len(extra),possible_changed_labels=len(changed))
    result=[]
    for url in sorted(expected|actual):
        before=old.get(url,[]); after=new.get(url,[])
        status='unexpected' if not before else 'missing' if not after else 'retained'
        result.append(dict(url=url,status=status,source_ids=before,page_ids=after,
                           occurrence_delta=len(after)-len(before)))
    flags=[]
    if review:
        flags.append('Check extraction notes and page structure.')
    if not old:
        flags.append('No original candidate links. Coverage cannot be established.')
    if any(r['state']!='candidate' for r in src+dst):
        flags.append('Review held links separately.')
    if missing or extra or changed:
        flags.append('Compare missing, added and possibly redirected labels with the owner map.')
    if any(r['status']=='retained' and r['occurrence_delta'] for r in result):
        flags.append('Confirm changed occurrence counts, including intentional consolidation.')
    return dict(counts=summary,review=flags,targets=result,possible_changed_source_ids=changed,
                source_occurrences=src,page_occurrences=dst,
                scope='Static destination comparison only. Access, freshness and live behavior untested.')

if __name__=='__main__':
    src,review=original()
    dst=[]
    notes=parse_html(read('page.html'),dst,'page.html')
    result=compare(src,dst,review or notes)
    result['page_notes']=notes
    scan=compat.inspect(read('page.html'))
    result['anchors']=['#task-'+k for k in scan.keys]
    result['review'].extend(sorted(x for x in scan.findings if 'task ID' in x))
    save('audit.json',result)

"""Read only the nominated local source copies. Never extract archive members to disk."""
import csv, io, re, zipfile
from pathlib import Path
from xml.etree import ElementTree as ET
from link_core import read, save, check, add, clean, counts, parse_html

def attr(el,key):
    return next((v for k,v in el.attrib.items() if k.split('}')[-1]==key),'')

def text(el):
    return ''.join(t.text or '' for t in el.iter() if t.tag.split('}')[-1]=='t')

def xml(z,name):
    raw=z.read(name).decode('utf-8-sig')
    check('<!'+'DOCTYPE' not in raw.upper() and '<!'+'ENTITY' not in raw.upper() and '\x00' not in raw,'Unexpected XML declarations')
    return ET.fromstring(raw)

def targets(z,part):
    path=Path(part)
    rel=(path.parent/'_rels'/(path.name+'.rels')).as_posix()
    if rel not in z.namelist():
        return {}
    return {el.get('Id'):el.get('Target','') for el in xml(z,rel)
            if el.get('Type','').endswith('/hyperlink') and el.get('TargetMode')=='External'}

def word(z,rows,source,notes):
    check('word/document.xml' in z.namelist(),'Expected Word document')
    for part in sorted(z.namelist()):
        if not re.fullmatch(r'word/(document|header\d+|footer\d+|footnotes|endnotes)\.xml',part):
            continue
        rel=targets(z,part)
        heading=''
        for i,p in enumerate(xml(z,part).iterfind('.//{*}p'),1):
            place=f'{source} {part[5:]} paragraph {i}'
            style=p.find('./{*}pPr/{*}pStyle')
            if style is not None and attr(style,'val').lower().startswith('heading'):
                heading=clean(text(p))
            field=None
            for el in p.iter():
                tag=el.tag.split('}')[-1]
                if tag in ('hyperlink','hlinkClick'):
                    target=rel.get(attr(el,'id'),'')
                    fragment=attr(el,'anchor') or attr(el,'docLocation')
                    if fragment and '#' not in target:
                        target+='#'+fragment
                    label=text(el) or attr(el,'tooltip') or text(p)
                    add(rows,label,target,heading,place)
                elif tag=='fldSimple':
                    wordfield(attr(el,'instr'),text(el),rows,heading,place,notes)
                elif tag=='fldChar':
                    kind=attr(el,'fldCharType')
                    if kind=='begin':
                        field=['','']
                    elif kind=='end' and field is not None:
                        wordfield(*field,rows,heading,place,notes)
                        field=None
                elif field is not None and tag in ('instrText','t'):
                    field[int(tag=='t')]+=el.text or ''
            if field is not None:
                notes.add('Check incomplete or nested Word fields manually.')

def wordfield(code,label,rows,heading,place,notes):
    if re.match(r'(?i)^\s*HYPERLINK\b',code):
        m=re.fullmatch(r'(?i)\s*HYPERLINK\s+(?:"([^"]+)"|([^\s\\"]+))\s*',code)
        if not m:
            notes.add('Complex Word fields held for manual review.')
        add(rows,label,(m[1] or m[2]) if m else '',heading,place)

def norm(v):
    return re.sub('[^a-z0-9]','',v.lower())

def table(records,rows,source,notes):
    header=None
    for line,cols,links in records:
        if not any(cols.values()) and not links:
            continue
        if header is None:
            header={norm(v):k for k,v in cols.items() if v}
            def get(*names):
                return next((header[n] for n in names if n in header),None)
            dest=get('url','link','linktoitem','destination','hyperlink','weburl','href','documenturl')
            label=get('label','displaytext','title','name','document','filename','filenamewithextension')
            section=get('section','category','folder','path','folderpath')
            if dest is not None and not links:
                continue
            notes.add('No standard URL header or link in header. Check the detected spreadsheet links.')
        place=source+' row '+str(line)
        target=cols.get(dest,'').strip()
        key=cols.get(section,'')
        name=cols.get(label,'')
        for k,url in links.items():
            add(rows,cols.get(k) or name,url,key,place+' cell '+str(k))
        if dest is not None and dest not in links:
            if target or not links:
                add(rows,name,target,key,place)
        elif dest is None:
            for k,v in cols.items():
                if k not in links and re.match('(?i)^https?://',v.strip()):
                    add(rows,name,v,key,place+' cell '+str(k))
    check(header is not None,'Empty table')

def sheet(z,rows,source,notes):
    shared=[]
    if 'xl/sharedStrings.xml' in z.namelist():
        shared=[text(cell) for cell in xml(z,'xl/sharedStrings.xml')]
    sheets=[n for n in z.namelist() if re.fullmatch(r'xl/worksheets/sheet\d+\.xml',n)]
    check(len(sheets)==1,'Provide a single visible worksheet or export the desired range to CSV')
    book=xml(z,'xl/workbook.xml')
    check(all(s.get('state','visible')=='visible' for s in book.findall('.//{*}sheet')),'Use a visible inventory sheet')
    part=sheets[0]
    root=xml(z,part)
    rel=targets(z,part)
    urls={}
    for ref in root.findall('.//{*}hyperlink'):
        pos=ref.get('ref','')
        check(re.fullmatch('[A-Z]+[0-9]+',pos),'Use individual hyperlinks rather than ranges')
        url=rel.get(attr(ref,'id'),'')
        if ref.get('location'):
            url+='#'+ref.get('location')
        urls[pos]=url
    def records():
        for row in root.iterfind('.//{*}sheetData/{*}row'):
            cols={}; links={}
            for cell in row.findall('{*}c'):
                ref=cell.get('r','')
                k=ref.rstrip('0123456789')
                v=cell.findtext('{*}v','')
                if cell.find('{*}f') is not None:
                    notes.add('Formula cells skipped. Supply literal destinations.')
                    v=''
                elif cell.get('t')=='s':
                    v=shared[int(v)]
                elif cell.get('t')=='inlineStr':
                    v=text(cell)
                cols[k]=v
                if ref in urls:
                    links[k]=urls.pop(ref)
            yield row.get('r','?'),cols,links
    table(records(),rows,source,notes)
    for cell,url in urls.items():
        add(rows,'',url,'',source+' cell '+cell)

def extract(file,rows,notes):
    data=read(file)
    kind=file.suffix.lower()
    if kind in ('.html','.htm'):
        notes.update(parse_html(data,rows,file.name))
    elif kind=='.csv':
        reader=csv.reader(io.StringIO(data.decode('utf-8-sig')),strict=True)
        table(((n,dict(enumerate(row)),{}) for n,row in enumerate(reader,1)),rows,file.name,notes)
    else:
        with zipfile.ZipFile(io.BytesIO(data)) as z:
            check(len(z.infolist())<=2000 and sum(p.file_size for p in z.infolist())<=50000000 and
                  len(set(z.namelist()))==len(z.namelist()) and all('vbaproject' not in n.lower() for n in z.namelist()),'Unsupported Office package')
            (word if kind=='.docx' else sheet)(z,rows,file.name,notes)

if __name__=='__main__':
    sources=sorted(f for f in Path('.').iterdir() if re.fullmatch(r'source[0-9]*\.(docx|html?|csv|xlsx)',f.name,re.I))
    check(1<=len(sources)<=20,'Provide 1 to 20 named input copies')
    rows=[]; notes=set(); files=[]
    for src in sources:
        n=len(rows)
        extract(src,rows,notes)
        files.append({'source':src.name,'detected':len(rows)-n})
        if n==len(rows):
            notes.add(src.name+' has no detected links. Check the source manually.')
    types={}
    for row in rows:
        path=row['url'].split('?')[0].split('#')[0].lower()
        kind=next((fmt for fmt,ext in [('PDF',('.pdf',)),('Excel',('.xlsx','.xls')),('Word',('.docx','.doc')),('PowerPoint',('.ppt','.pptx'))] if path.endswith(ext)),'Other')
        types.setdefault(kind,[]).append(row['id'])
    save('inventory.json',dict(version=1,by_type=types,files=files,counts=counts(rows),notes=sorted(notes),links=rows))

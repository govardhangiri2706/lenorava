import re, json, sys
from pathlib import Path
ROOT = Path(r'c:/laragon/www/franchise-dashboard')
p = ROOT / 'assets/js/services/api.js'
if not p.exists():
    print('SOURCE_NOT_FOUND', file=sys.stderr); sys.exit(1)
s = p.read_text(encoding='utf-8')
# locate window.API = { ... } block
m = re.search(r"window\.API\s*=\s*{", s)
if not m:
    print('window.API block not found', file=sys.stderr); sys.exit(2)
obj_start = s.find('{', m.end()-1)
# find matching closing brace
i = obj_start; depth = 0; in_str=False; esc=False
while i < len(s):
    ch = s[i]
    if in_str:
        if esc: esc=False
        elif ch == '\\': esc=True
        elif ch == str_char: in_str=False
    else:
        if ch in ('"','\''):
            in_str=True; str_char=ch
        elif ch == '{': depth +=1
        elif ch == '}':
            depth -=1
            if depth==0:
                obj_end = i
                break
    i+=1
else:
    print('matching brace not found', file=sys.stderr); sys.exit(3)
prefix = s[:obj_start+1]
obj_text = s[obj_start+1:obj_end]
suffix = s[obj_end:]
# parse props
props=[]
idx=0; n=len(obj_text)
while idx<n:
    while idx<n and obj_text[idx].isspace(): idx+=1
    if idx>=n: break
    # key
    if obj_text[idx] in ('"', "'"):
        quote=obj_text[idx]; idx2=idx+1
        while idx2<n:
            if obj_text[idx2]==quote and obj_text[idx2-1] !='\\': break
            idx2+=1
        key=obj_text[idx+1:idx2]; idx=idx2+1
    else:
        m2 = re.match(r"([A-Za-z0-9_$]+)\s*:\s*", obj_text[idx:])
        if not m2:
            break
        key = m2.group(1); idx += m2.end()
    # ensure colon
    if obj_text[idx-1] != ':':
        col = obj_text.find(':', idx)
        if col==-1: break
        idx = col+1
    val_start = idx
    depth=0; in_str=False; esc=False
    while idx<n:
        ch=obj_text[idx]
        if in_str:
            if esc: esc=False
            elif ch=='\\': esc=True
            elif ch==str_char: in_str=False
        else:
            if ch in ('"','\''):
                in_str=True; str_char=ch
            elif ch in ('{','[','('): depth+=1
            elif ch in ('}',']',')'):
                if depth>0: depth-=1
            elif ch==',' and depth==0:
                break
        idx+=1
    val = obj_text[val_start:idx].rstrip()
    props.append((key, val, val_start))
    if idx<n and obj_text[idx]==',': idx+=1
# last occurrence map
last={}; positions={}
for i,(k,v,pos) in enumerate(props):
    last[k]=v; positions[k]=i
from collections import Counter
counts=Counter([k for k,v,p in props])
duplicates=[k for k,c in counts.items() if c>1]
removed = [k for k in duplicates]
# build cleaned in order of last occurrence
ordered = sorted(positions.items(), key=lambda x:x[1])
cleaned_props = [(k,last[k]) for k,pos in ordered]
lines=[]
for k,v in cleaned_props:
    if re.match(r'^[A-Za-z_$][A-Za-z0-9_$]*$', k):
        lines.append(f"{k}: {v.strip()}")
    else:
        lines.append(f'"{k}": {v.strip()}')
cleaned_obj_text = ',\n\n  '.join(lines)
new_content = prefix + '\n  ' + cleaned_obj_text + '\n' + suffix
# write back to original file (create backup first)
bak = p.with_suffix('.js.bak')
if not bak.exists():
    bak.write_text(s, encoding='utf-8')
p.write_text(new_content, encoding='utf-8')
summary = {
    'removedCount': sum(counts[k]-1 for k in counts if counts[k]>1),
    'removedNames': removed,
}
json_path = ROOT / 'assets/js/services/api_dedupe_summary.json'
json_path.write_text(json.dumps(summary, indent=2), encoding='utf-8')
print('DONE')

import re, json, sys
from pathlib import Path
p = Path('assets/js/services/api.js')
s = p.read_text(encoding='utf-8')
# locate window.API = { ... } block
m = re.search(r"window\.API\s*=\s*{", s)
if not m:
    print('window.API block not found', file=sys.stderr); sys.exit(2)
start = m.start()
obj_start = s.find('{', m.end()-1)
# find matching closing brace for that object
i = obj_start
depth = 0
in_str = False
str_char = ''
escape = False
while i < len(s):
    ch = s[i]
    if in_str:
        if escape:
            escape = False
        elif ch == '\\':
            escape = True
        elif ch == str_char:
            in_str = False
    else:
        if ch in ('"', "'"):
            in_str = True; str_char = ch
        elif ch == '{':
            depth += 1
        elif ch == '}':
            depth -= 1
            if depth == 0:
                obj_end = i
                break
    i += 1
else:
    print('could not find matching brace', file=sys.stderr); sys.exit(3)
# extract prefix, object text, suffix
prefix = s[:obj_start+1]
obj_text = s[obj_start+1:obj_end]
suffix = s[obj_end:]
# parse top-level properties
props = []
idx = 0
n = len(obj_text)
while idx < n:
    # skip whitespace
    while idx < n and obj_text[idx].isspace(): idx += 1
    if idx>=n: break
    # read key
    key = None
    if obj_text[idx] in ('"', "'"):
        quote = obj_text[idx]; idx2 = idx+1
        while idx2 < n:
            if obj_text[idx2] == quote and obj_text[idx2-1] != '\\': break
            idx2 += 1
        key = obj_text[idx+1:idx2]
        idx = idx2+1
    else:
        # unquoted key: read until colon
        m = re.match(r"([A-Za-z0-9_$]+)\s*:\s*", obj_text[idx:])
        if not m:
            # weird token; skip until next comma
            # find next comma at depth 0
            # fallback: break
            break
        key = m.group(1)
        idx += m.end()
    # now idx is after colon (or quote closing)
    # ensure colon is consumed
    if obj_text[idx-1] != ':':
        # find the next colon
        col = obj_text.find(':', idx)
        if col==-1: break
        idx = col+1
    # capture value: read until next top-level comma
    # track depth for braces, parentheses, brackets, and strings
    val_start = idx
    depth = 0
    in_str = False
    str_char = ''
    escape = False
    while idx < n:
        ch = obj_text[idx]
        if in_str:
            if escape:
                escape = False
            elif ch == '\\':
                escape = True
            elif ch == str_char:
                in_str = False
        else:
            if ch in ('"', "'"):
                in_str = True; str_char = ch
            elif ch in ('{','[','('):
                depth += 1
            elif ch in ('}',']',')'):
                if depth>0: depth -= 1
            elif ch == ',' and depth==0:
                # end of property
                break
        idx += 1
    val = obj_text[val_start:idx].rstrip()
    props.append((key, val, val_start))
    # skip comma
    if idx < n and obj_text[idx] == ',': idx += 1
# Build map of last occurrence
last = {}
positions = {}
for i,(k,v,pos) in enumerate(props):
    last[k] = v
    positions[k] = i
# duplicates removed: keys with count >1
from collections import Counter
counts = Counter([k for k,v,p in props])
duplicates = [k for k,c in counts.items() if c>1]
removed = []
for k in duplicates:
    removed.append(k)
# Build cleaned props in order of last occurrence positions
ordered = sorted(positions.items(), key=lambda x: x[1])
# But we want only the last occurrence implementations; however positions currently record last index; sorting by positions yields order of last occurrences
cleaned_props = []
for k,pos in ordered:
    cleaned_props.append((k, last[k]))
# construct cleaned object text
lines = []
for k,v in cleaned_props:
    # if key is valid identifier, keep unquoted
    if re.match(r'^[A-Za-z_$][A-Za-z0-9_$]*$', k):
        lines.append(f"{k}: {v.strip()}")
    else:
        lines.append(f'"{k}": {v.strip()}')
cleaned_obj_text = ',\n\n  '.join(lines)
# rebuild full file
new_content = prefix + '\n  ' + cleaned_obj_text + '\n' + suffix
# write tmp and summary
p_tmp = Path('assets/js/services/api.js.tmp')
p_tmp.write_text(new_content, encoding='utf-8')
summary = {
    'removedCount': sum(counts[k]-1 for k in counts if counts[k]>1),
    'removedNames': removed,
    'remainingDuplicateChecks': []
}
# verify no duplicates remain
# parse cleaned and check duplicates
s2 = new_content
m2 = re.search(r"window\.API\s*=\s*{", s2)
obj_start2 = s2.find('{', m2.end()-1)
# find matching end
i = obj_start2; depth = 0; in_str=False; esc=False
while i < len(s2):
    ch = s2[i]
    if in_str:
        if esc: esc=False
        elif ch == '\\': esc=True
        elif ch == str_char: in_str=False
    else:
        if ch in ('"', "'"):
            in_str=True; str_char=ch
        elif ch=='{': depth+=1
        elif ch=='}':
            depth-=1
            if depth==0:
                obj_end2=i; break
    i+=1
obj_text2 = s2[obj_start2+1:obj_end2]
# extract keys
keys2 = []
idx=0; n=len(obj_text2)
while idx<n:
    while idx<n and obj_text2[idx].isspace(): idx+=1
    if idx>=n: break
    if obj_text2[idx] in ('"', "'"):
        quote=obj_text2[idx]; idx2=idx+1
        while idx2<n:
            if obj_text2[idx2]==quote and obj_text2[idx2-1] !='\\': break
            idx2+=1
        key=obj_text2[idx+1:idx2]; idx=idx2+1
    else:
        m = re.match(r"([A-Za-z0-9_$]+)\s*:\s*", obj_text2[idx:])
        if not m: break
        key=m.group(1); idx+=m.end()
    keys2.append(key)
    # skip value similar simplistic
    depth=0; in_str=False; esc=False
    while idx<n:
        ch=obj_text2[idx]
        if in_str:
            if esc: esc=False
            elif ch=='\\': esc=True
            elif ch==str_char: in_str=False
        else:
            if ch in ('"',"'"): in_str=True; str_char=ch
            elif ch in ('{','[','('): depth+=1
            elif ch in ('}',']',')'):
                if depth>0: depth-=1
            elif ch==',' and depth==0:
                break
        idx+=1
    if idx<n and obj_text2[idx]==',': idx+=1
summary['remainingDuplicateChecks'] = [k for k,c in Counter(keys2).items() if c>1]
# write summary
Path('assets/js/services/api_dedupe_summary.json').write_text(json.dumps(summary, indent=2), encoding='utf-8')
print('WROTE tmp and summary')

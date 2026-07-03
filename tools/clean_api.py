import re
from pathlib import Path
root = Path('assets/js/services')
source = root / 'api.js'
clean = root / 'api.js.cleaned'
text = source.read_text(encoding='utf-8')
start = text.find('window.API')
if start < 0:
    raise SystemExit('window.API not found')
brace = text.find('{', text.find('=', start))
if brace < 0:
    raise SystemExit('opening brace not found')
# find matching closing brace for window.API object
idx = brace
depth = 0
in_str = False
quote = ''
escape = False
while idx < len(text):
    ch = text[idx]
    if in_str:
        if escape:
            escape = False
        elif ch == '\\':
            escape = True
        elif ch == quote:
            in_str = False
    else:
        if ch in ('"', "'"):
            in_str = True
            quote = ch
        elif ch == '{':
            depth += 1
        elif ch == '}':
            depth -= 1
            if depth == 0:
                end = idx
                break
    idx += 1
if depth != 0:
    raise SystemExit('matching closing brace not found')
obj_text = text[brace+1:end]
prefix = text[:brace+1]
suffix = text[end:]
# parse properties
props = []
idx = 0
n = len(obj_text)
while idx < n:
    # skip whitespace and commas
    while idx < n and obj_text[idx] in ' \t\r\n,':
        idx += 1
    if idx >= n:
        break
    # read key
    if obj_text[idx] in ('"', "'"):
        q = obj_text[idx]
        idx2 = idx + 1
        key = ''
        while idx2 < n:
            ch = obj_text[idx2]
            if ch == q and obj_text[idx2-1] != '\\':
                break
            idx2 += 1
        key = obj_text[idx+1:idx2]
        idx = idx2 + 1
    else:
        m = re.match(r'([A-Za-z_$][A-Za-z0-9_$]*)\s*:', obj_text[idx:])
        if not m:
            # unparseable, stop
            break
        key = m.group(1)
        idx += m.end()
    # skip whitespace until colon if needed
    while idx < n and obj_text[idx] not in ':':
        idx += 1
    if idx < n and obj_text[idx] == ':':
        idx += 1
    # skip spaces after colon
    while idx < n and obj_text[idx] in ' \t\r\n':
        idx += 1
    # capture value until next top-level comma
    val_start = idx
    depth = 0
    in_str = False
    quote = ''
escape = False
    while idx < n:
        ch = obj_text[idx]
        if in_str:
            if escape:
                escape = False
            elif ch == '\\':
                escape = True
            elif ch == quote:
                in_str = False
        else:
            if ch in ('"', "'"):
                in_str = True
                quote = ch
            elif ch in '{[(':
                depth += 1
            elif ch in '}])':
                if depth > 0:
                    depth -= 1
            elif ch == ',' and depth == 0:
                break
        idx += 1
    val = obj_text[val_start:idx].rstrip()
    props.append((key, val))
    # skip comma
    if idx < n and obj_text[idx] == ',':
        idx += 1
# keep only last implementation
last = {}
order = []
for key, val in props:
    last[key] = val
for key, val in props:
    if key in last and key not in order and list(last.keys())[-1] == key:
        pass
# the above order logic is wrong, use last occurrence order
seen = set()
order = []
for key, val in reversed(props):
    if key not in seen:
        seen.add(key)
        order.append(key)
order = list(reversed(order))
cleaned = []
for key in order:
    val = last[key]
    if re.match(r'^[A-Za-z_$][A-Za-z0-9_$]*$', key):
        cleaned.append(f'{key}: {val}')
    else:
        cleaned.append(f'"{key}": {val}')
new_text = prefix + '\n  ' + ',\n\n  '.join(cleaned) + '\n' + suffix
clean.write_text(new_text, encoding='utf-8')
print('WROTE', clean)

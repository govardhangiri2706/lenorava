import re
from pathlib import Path
path = Path('assets/js/services/api.js')
text = path.read_text(encoding='utf-8')
# extract window.API object text
m = re.search(r'window\.API\s*=\s*{', text)
if not m:
    raise SystemExit('window.API not found')
start = m.end()
brace = text.find('{', m.start())
i = brace
counter = 0
in_str = False
quote = ''
escape = False
while i < len(text):
    ch = text[i]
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
            counter += 1
        elif ch == '}':
            counter -= 1
            if counter == 0:
                end = i
                break
    i += 1
obj = text[brace+1:end]
# find top-level keys
keys = []
idx = 0
while idx < len(obj):
    while idx < len(obj) and obj[idx].isspace():
        idx += 1
    if idx >= len(obj):
        break
    if obj[idx] in ('"', "'"):
        q = obj[idx]
        idx2 = idx + 1
        while idx2 < len(obj):
            if obj[idx2] == q and obj[idx2-1] != '\\':
                break
            idx2 += 1
        key = obj[idx+1:idx2]
        idx = idx2 + 1
    else:
        m2 = re.match(r'([A-Za-z_$][A-Za-z0-9_$]*)\s*:\s*', obj[idx:])
        if not m2:
            break
        key = m2.group(1)
        idx += m2.end()
    keys.append(key)
    depth = 0
    in_str = False
    escape = False
    while idx < len(obj):
        ch = obj[idx]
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
            elif ch in ('{', '[', '('):
                depth += 1
            elif ch in ('}', ']', ')'):
                if depth > 0:
                    depth -= 1
            elif ch == ',' and depth == 0:
                idx += 1
                break
        idx += 1

from collections import Counter
counts = Counter(keys)
duplicates = {k: v for k, v in counts.items() if v > 1}
Path('assets/js/services/api_duplicates.json').write_text(str(duplicates), encoding='utf-8')
print('done')

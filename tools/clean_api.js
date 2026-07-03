const fs = require('fs');
const path = require('path');
const filePath = path.join('assets', 'js', 'services', 'api.js');
const outPath = path.join('assets', 'js', 'services', 'api.js.cleaned');
const text = fs.readFileSync(filePath, 'utf8');
const start = text.indexOf('window.API');
if (start < 0) {
  throw new Error('window.API not found');
}
const brace = text.indexOf('{', text.indexOf('=', start));
if (brace < 0) throw new Error('opening brace not found');
let idx = brace;
let depth = 0;
let inStr = false;
let quote = '';
let escape = false;
while (idx < text.length) {
  const ch = text[idx];
  if (inStr) {
    if (escape) {
      escape = false;
    } else if (ch === '\\') {
      escape = true;
    } else if (ch === quote) {
      inStr = false;
    }
  } else {
    if (ch === '"' || ch === "'") {
      inStr = true;
      quote = ch;
    } else if (ch === '{') {
      depth += 1;
    } else if (ch === '}') {
      depth -= 1;
      if (depth === 0) {
        break;
      }
    }
  }
  idx += 1;
}
if (depth !== 0) throw new Error('matching closing brace not found');
const objText = text.slice(brace + 1, idx);
const prefix = text.slice(0, brace + 1);
const suffix = text.slice(idx);
const props = [];
let i = 0;
function isWS(ch) { return ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r'; }
while (i < objText.length) {
  while (i < objText.length && (isWS(objText[i]) || objText[i] === ',')) i += 1;
  if (i >= objText.length) break;
  let key = '';
  if (objText[i] === '"' || objText[i] === "'") {
    const q = objText[i];
    let j = i + 1;
    while (j < objText.length) {
      if (objText[j] === q && objText[j-1] !== '\\') break;
      j += 1;
    }
    key = objText.slice(i+1, j);
    i = j + 1;
  } else {
    const m = objText.slice(i).match(/^([A-Za-z_$][A-Za-z0-9_$]*)\s*:/);
    if (!m) break;
    key = m[1];
    i += m[0].length;
  }
  while (i < objText.length && objText[i] !== ':') i += 1;
  if (objText[i] === ':') i += 1;
  while (i < objText.length && isWS(objText[i])) i += 1;
  const valStart = i;
  let depth2 = 0;
  inStr = false;
  escape = false;
  quote = '';
  while (i < objText.length) {
    const ch = objText[i];
    if (inStr) {
      if (escape) {
        escape = false;
      } else if (ch === '\\') {
        escape = true;
      } else if (ch === quote) {
        inStr = false;
      }
    } else {
      if (ch === '"' || ch === "'") {
        inStr = true;
        quote = ch;
      } else if (ch === '{' || ch === '[' || ch === '(') {
        depth2 += 1;
      } else if (ch === '}' || ch === ']' || ch === ')') {
        if (depth2 > 0) depth2 -= 1;
      } else if (ch === ',' && depth2 === 0) {
        break;
      }
    }
    i += 1;
  }
  const val = objText.slice(valStart, i).trimRight();
  props.push({key, val});
  if (objText[i] === ',') i += 1;
}
const last = new Map();
const reversed = [];
for (let p of props) {
  last.set(p.key, p.val);
}
for (let i = props.length - 1; i >= 0; i -= 1) {
  const key = props[i].key;
  if (!reversed.includes(key)) reversed.push(key);
}
const order = reversed.reverse();
const lines = order.map(key => {
  const val = last.get(key);
  if (/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(key)) {
    return `${key}: ${val}`;
  }
  return `"${key}": ${val}`;
});
const outText = prefix + '\n  ' + lines.join(',\n\n  ') + '\n' + suffix;
fs.writeFileSync(outPath, outText, 'utf8');
fs.writeFileSync(path.join('assets','js','services','api_duplicates.txt'), order.join('\n'), 'utf8');
console.log('written cleaned api file');
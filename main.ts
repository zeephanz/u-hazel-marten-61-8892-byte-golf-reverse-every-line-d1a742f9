import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const [name] = readdirSync('/input');
const text = readFileSync('/input/' + name, 'utf8');
const result = [...text].reverse().join('').split('\n').reverse().join('\n');
writeFileSync('/output/' + name.slice(0, -2) + 'out', text && !text.endsWith('\n') ? result + '\n' : result);

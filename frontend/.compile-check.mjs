import { compile, compileModule } from './node_modules/svelte/src/compiler/index.js';
import fs from 'node:fs'; import path from 'node:path';
const files = [];
(function walk(d){ for (const f of fs.readdirSync(d)) { const p = path.join(d,f); if (fs.statSync(p).isDirectory()) walk(p); else if (p.endsWith('.svelte') || p.endsWith('.svelte.ts')) files.push(p); } })('src');
let errors = 0;
for (const f of files) {
  const src = fs.readFileSync(f, 'utf8');
  try {
    const r = f.endsWith('.svelte') ? compile(src, { filename: f, generate: 'client' }) : null;
    const warns = r ? r.warnings : [];
    console.log((warns.length ? 'WARN ' : 'ok   ') + f);
    for (const w of warns) console.log('    ', w.code, '-', w.message.split('\n')[0], w.start ? `(line ${w.start.line})` : '');
  } catch (e) { errors++; console.log('ERR  ' + f + '\n     ' + e.message.split('\n')[0] + (e.start ? ` (line ${e.start.line})` : '')); }
}
console.log(errors ? `${errors} files failed` : 'all compiled');

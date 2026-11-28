#!/usr/bin/env node
// wasm-parity.js : the WebAssembly court against the reference court. Each fixture of the suite goes through
// prosa_check_files, with every text of the fixtures folder in the map, and through `prosa check --json` run in that
// folder. The two lists of findings are compared on code, severity, level, line, subject, message, piece and style,
// and the codes are compared with the fixture's `// Expected:` line. Exit 0 when both agree on every fixture, 1 on
// any difference, 2 when the wasm is not built.
//   node tools/prosa/wasm-parity.js [--verbose]
'use strict';
const fs = require('fs'); const path = require('path'); const { spawnSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..', '..');
const CLI = path.join(ROOT, 'tools', 'prosa', 'cli.js');
const WASM = path.join(ROOT, 'zig', 'zig-out', 'bin', 'prosa.wasm');
const FX = path.join(ROOT, 'conformance', 'fixtures');
const verbose = process.argv.includes('--verbose');
if (!fs.existsSync(WASM)) { process.stderr.write('wasm-parity: ' + WASM + ' is not built: cd zig && zig build wasm -Doptimize=ReleaseSmall\n'); process.exit(2); }

const X = new WebAssembly.Instance(new WebAssembly.Module(fs.readFileSync(WASM)), {}).exports;
const put = b => { if (!b.length) return [0, 0]; const p = X.prosa_alloc(b.length); new Uint8Array(X.memory.buffer, p, b.length).set(b); return [p, b.length]; };
const u32 = n => { const b = Buffer.alloc(4); b.writeUInt32LE(n); return b; };
const parts = [];
for (const n of fs.readdirSync(FX).filter(n => /\.(md|markdown|html?)$/i.test(n)).sort()) {
  const nb = Buffer.from(n, 'utf8'), tb = fs.readFileSync(path.join(FX, n)); parts.push(u32(nb.length), nb, u32(tb.length), tb);
}
const map = Buffer.concat(parts);
function wasmCheck(src) {
  const [pp, pl] = put(src), [mp, ml] = put(map);
  const r = X.prosa_check_files(pp, pl, mp, ml, 4);
  X.prosa_free(pp, pl); X.prosa_free(mp, ml);
  if (!r) return null;
  const len = new DataView(X.memory.buffer).getUint32(r, true);
  const env = JSON.parse(Buffer.from(new Uint8Array(X.memory.buffer, r + 4, len)).toString('utf8'));
  X.prosa_free(r, 4 + len);
  return env.diagnostics;
}
const key = d => [d.code, d.severity, d.level, d.span.line, d.subject, d.message, d.piece || '', d.style || ''].join(' | ');

let same = 0, differ = 0, expected = 0, findings = 0;
for (const f of fs.readdirSync(FX).sort()) {
  if (!f.endsWith('.proz')) continue;
  const src = fs.readFileSync(path.join(FX, f));
  const m = /^\/\/ Expected:\s*(.*)$/m.exec(src.toString('utf8'));
  const w = wasmCheck(src);
  const r = spawnSync('node', [CLI, 'check', f, '--json'], { cwd: FX, encoding: 'utf8', maxBuffer: 1 << 28 });
  let j = null; try { j = JSON.parse(r.stdout).diagnostics; } catch (e) { /* unreadable */ }
  const wk = w && w.map(key).sort(), jk = j && j.map(key).sort();
  const ok = wk && jk && JSON.stringify(wk) === JSON.stringify(jk);
  if (ok) same++; else differ++;
  if (jk) findings += jk.length;
  if (m && w) {
    const want = m[1].trim() === 'none' ? [] : m[1].split(',').map(s => s.trim()).filter(Boolean).sort();
    const got = Array.from(new Set(w.map(d => d.code))).sort();
    if (JSON.stringify(got) === JSON.stringify(want)) expected++;
    else if (verbose || ok) console.log('expected ' + f + ': ' + (want.join(', ') || 'none') + ', got ' + (got.join(', ') || 'none'));
  }
  if (!ok) console.log('differs ' + f + '\n  wasm: ' + (wk ? wk.join('\n        ') : 'no block') + '\n  js:   ' + (jk ? jk.join('\n        ') : 'unreadable'));
}
const total = same + differ;
console.log(same + ' of ' + total + ' fixtures give the same findings as the reference court (' + findings + ' findings); ' + expected + ' of ' + total + ' give the expected codes');
process.exit(differ || expected !== total ? 1 : 0);

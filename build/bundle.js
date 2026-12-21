// build/bundle.js — concatenates CSS and bundles the ES modules into
// assets/site.css and assets/site.js. ~4 requests on first load (§2).
//
// The JS bundler is a ~50-line module-registry packer. It handles the two
// import/export forms this codebase uses and nothing else, deliberately:
//   import { a, b as c } from './x.js'
//   export const NAME = …   |   export function NAME() {}

import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import { dirname, resolve, relative, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const p = (...s) => join(ROOT, ...s);

/* ────────────────────────── CSS ────────────────────────── */

async function walk(dir, out = []) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, e.name);
    if (e.isDirectory()) await walk(full, out);
    else out.push(full);
  }
  return out;
}

// NOTE: ':' is deliberately absent from the character class below.
// Stripping the space BEFORE a colon rewrites the descendant selector
// `.prose :is(h2,h3)` into the compound `.prose:is(h2,h3)` — a different
// selector that silently matches nothing. Space AFTER a colon is removed
// separately, which is always safe. (web.md D10)
const minifyCss = css => css
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\s+/g, ' ')
  .replace(/\s*([{};,>])\s*/g, '$1')
  .replace(/:\s+/g, ':')
  .replace(/;}/g, '}')
  .trim();

/* Sorting the raw OS paths `walk()` returns is a cross-platform trap: Windows
   joins with `\`, macOS/Linux with `/`, and those two characters do not sort
   the same way relative to letters. The same component tree could therefore
   concatenate in a DIFFERENT order on a Mac than on Windows, silently
   changing which rule wins a cascade tie — exactly the kind of thing that
   shows up as "the colours are wrong on the other machine" with no error at
   all. Comparing a normalised, forward-slash relative key removes the OS from
   the sort entirely, so the same tree always concatenates the same way. */
const sortKey = f => relative(ROOT, f).replace(/\\/g, '/');
const byPath = (a, b) => (sortKey(a) < sortKey(b) ? -1 : sortKey(a) > sortKey(b) ? 1 : 0);

async function buildCss() {
  const componentFiles = (await walk(p('components'))).filter(f => f.endsWith('.css'));
  // Order: universal foundation -> component tokens (L3) -> component structure.
  const order = [
    p('universal/tokens.css'),
    p('universal/base.css'),
    p('universal/motion.css'),
    ...componentFiles.filter(f => f.endsWith('.vars.css')).sort(byPath),
    ...componentFiles.filter(f => !f.endsWith('.vars.css')).sort(byPath),
    p('universal/print.css'),
  ];

  const parts = [];
  for (const f of order) {
    parts.push(`/* ${relative(ROOT, f).replace(/\\/g, '/')} */\n${await readFile(f, 'utf8')}`);
  }
  const out = minifyCss(parts.join('\n\n'));
  await mkdir(p('assets'), { recursive: true });
  await writeFile(p('assets/site.css'), out, 'utf8');
  return { files: order.length, bytes: out.length };
}

/* ────────────────────────── JS ────────────────────────── */

const modules = new Map();       // absolute path -> transformed source
let counter = 0;
const ids = new Map();
const idOf = f => ids.get(f) ?? (ids.set(f, `m${counter++}`), ids.get(f));

const IMPORT_RE = /^[ \t]*import\s*\{([^}]*)\}\s*from\s*['"]([^'"]+)['"];?[ \t]*$/gm;
const EXPORT_RE = /^[ \t]*export\s+(const|let|function|class)\s+([A-Za-z_$][\w$]*)/gm;

async function collect(file) {
  if (modules.has(file)) return;
  modules.set(file, null);                       // reserve slot (cycle guard)
  let src = await readFile(file, 'utf8');

  const deps = [];
  src = src.replace(IMPORT_RE, (_, names, spec) => {
    const dep = resolve(dirname(file), spec);
    deps.push(dep);
    const bindings = names.split(',').map(s => s.trim()).filter(Boolean)
      .map(s => s.includes(' as ') ? s.replace(/\s+as\s+/, ': ') : s)
      .join(', ');
    return `const { ${bindings} } = __req('${idOf(dep)}');`;
  });

  const exported = [...src.matchAll(EXPORT_RE)].map(m => m[2]);
  src = src.replace(EXPORT_RE, (_, kind, name) => `${kind} ${name}`);
  if (exported.length) src += `\n__exp(${exported.map(n => `['${n}', ${n}]`).join(', ')});\n`;

  for (const d of deps) await collect(d);
  modules.set(file, src);
  idOf(file);
}

// Line-oriented comment stripping. Only drops comments that OWN their line, so
// a "//" inside a string or a URL is never touched.
const stripComments = js => {
  const out = [];
  let inBlock = false;
  for (const line of js.split('\n')) {
    const t = line.trim();
    if (inBlock) { if (t.endsWith('*/')) inBlock = false; continue; }
    if (t.startsWith('/*')) { if (!t.endsWith('*/')) inBlock = true; continue; }
    if (t.startsWith('//') || t === '') continue;
    out.push(line);
  }
  return out.join('\n');
};

async function buildJs() {
  const entry = p('src/site.js');
  await collect(entry);

  const defs = [...modules.entries()].map(([file, src]) =>
    `'${idOf(file)}': function (__exp) {\n${stripComments(src)}\n}`).join(',\n');

  const out = `(function () {
'use strict';
var __defs = {\n${defs}\n};
var __cache = {};
function __req(id) {
  if (__cache[id]) return __cache[id];
  var e = {};
  __cache[id] = e;
  __defs[id](function () {
    for (var i = 0; i < arguments.length; i++) e[arguments[i][0]] = arguments[i][1];
  });
  return e;
}
__req('${idOf(entry)}');
})();
`;
  await writeFile(p('assets/site.js'), out, 'utf8');
  return { files: modules.size, bytes: out.length };
}

const css = await buildCss();
const js = await buildJs();
console.log(`bundle: ${css.files} css files -> ${(css.bytes / 1024).toFixed(1)} KB`);
console.log(`bundle: ${js.files} js modules -> ${(js.bytes / 1024).toFixed(1)} KB`);

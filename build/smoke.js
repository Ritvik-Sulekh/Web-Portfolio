// build/smoke.js — executes the built bundle against a DOM stub and asserts the
// interactive components actually WIRE UP.
//
// The weak version of this test (stub returns empty lists) passes vacuously:
// every mount() early-returns, nothing throws, and a completely dead bundle
// looks healthy. So the stub below answers selectors with real stub nodes and
// counts the listeners each component registers. (D14)

import { readFile } from 'node:fs/promises';
import { dirname, resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/** Every listener registered anywhere, as "selectorTag:eventType". */
const listeners = [];

/** Anything the page tried to send to the network. Must stay empty. */
const beaconCalls = [];

/** Timer delays requested at mount, recorded rather than scheduled. */
const timers = [];

function el(name = 'div', id = '') {
  const node = {
    __name: name,
    tagName: name.toUpperCase(),
    id,
    dataset: {}, style: {}, attributes: {}, children: [],
    hidden: false, tabIndex: 0, value: '', title: '', innerHTML: '', textContent: '',
    isContentEditable: false, origin: 'http://localhost', href: 'http://localhost/x.html',
    classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
    setAttribute(k, v) { this.attributes[k] = v; },
    getAttribute(k) { return this.attributes[k] ?? null; },
    removeAttribute(k) { delete this.attributes[k]; },
    toggleAttribute() {}, hasAttribute() { return false; },
    addEventListener(type) { listeners.push(`${name}:${type}`); },
    removeEventListener() {},
    append() {}, focus() {}, blur() {}, select() {}, click() {}, scrollIntoView() {},
    closest: () => null, contains: () => false,
    /* Components that anchor a listener on their container (the calendar
       listens on the clock wrapper) need this to exist. */
    get parentElement() { return el(`${name}-parent`); },
    querySelector: sel => resolveOne(sel),
    querySelectorAll: sel => resolveAll(sel),
  };
  return node;
}

/* Selector -> stub nodes. Only the selectors the components actually use. */
const SINGLE = {
  '.navbar': 'navbar',
  '.navbar__toggle': 'navbar-toggle',
  '.searchbar__input': 'search-input',
  '.searchbar__modal': 'search-results',
  '.searchbar__overlay': 'search-overlay',
  '.searchbar__panelinput': 'search-panel-input',
  '.searchbar__modalresults': 'search-modal-results',
  '#search-status': 'search-status',
  '.themetoggle': 'theme-toggle',
  '.navclock': 'navclock-host',
  '.navclock__now': 'navclock',
  '.navdial': 'navdial',
  '.navdial__hour': 'navdial-hour',
  '.navdial__min': 'navdial-min',
  '.navdial__sec': 'navdial-sec',
  '.docfinder__input': 'doc-filter',
  '.docfinder__empty': 'doc-empty',
  '.docfinder__count': 'doc-count',
  '.navcal': 'navcal',
  '.navcal__month': 'navcal-month',
  '.navcal__dow': 'navcal-dow',
  '.navcal__grid': 'navcal-grid',
  '#page-panel': 'page-panel',
  '#main': 'main',
  '.panel__toggle': 'panel-toggle',
  '#panel-list': 'panel-list',
};
const MULTI = {
  '.btn[data-copy]': ['copy-btn'],
  '.tablist': ['tablist'],
  '[role="tab"]': ['tab-a', 'tab-b', 'tab-c'],
  '.navlinks__group': ['navgroup-a', 'navgroup-b'],
  '.navlinks__item': ['navitem-a', 'navitem-b'],
  '.searchbar__opt': ['opt-a'],
  '.docfinder': ['docfinder'],
  '.docfinder__item': ['doc-a', 'doc-b'],
};

const resolveOne = sel => (SINGLE[sel] ? el(SINGLE[sel]) : null);
const resolveAll = sel => (MULTI[sel] ?? []).map(n => el(n));

const documentStub = {
  documentElement: el('html'),
  head: el('head'),
  body: el('body'),
  activeElement: el('active'),
  createElement: tag => el(tag),
  querySelector: resolveOne,
  querySelectorAll: resolveAll,
  addEventListener(type) { listeners.push(`document:${type}`); },
  removeEventListener() {},
};

const sandbox = {
  console,
  document: documentStub,
  location: { origin: 'http://localhost', href: 'http://localhost/' },
  localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
  matchMedia: () => ({
    matches: false,
    addEventListener(type) { listeners.push(`mql:${type}`); },
    removeEventListener() {},
  }),
  addEventListener(type) { listeners.push(`window:${type}`); },
  removeEventListener() {},
  dispatchEvent() {},
  CustomEvent: class { constructor(t, o) { Object.assign(this, o); } },
  navigator: {
    clipboard: { writeText: async () => {} },
    sendBeacon: (url) => { beaconCalls.push(url); return true; },
    doNotTrack: null,
  },
  /* Timers are RECORDED, never scheduled. A component that starts a repeating
     timer at mount (the search placeholder does) would otherwise keep Node's
     event loop alive and hang the build forever. */
  setTimeout: (fn, ms) => { timers.push(ms); return timers.length; },
  clearTimeout: () => {},
  setInterval: (fn, ms) => { timers.push(ms); return timers.length; },
  clearInterval: () => {},
  fetch: (url) => { beaconCalls.push(url); return Promise.resolve(); },
  Blob: class { constructor(parts, opts) { this.parts = parts; this.type = opts?.type; } },
  scrollY: 0,
  IntersectionObserver: class {
    constructor(cb) { this.cb = cb; }
    observe() {}
    unobserve() {}
    disconnect() {}
  },
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;

const code = await readFile(join(ROOT, 'assets/site.js'), 'utf8');

try {
  runInNewContext(code, sandbox, { filename: 'assets/site.js' });
} catch (err) {
  console.error(`FAIL  bundle threw at runtime:\n      ${err.name}: ${err.message}`);
  if (err.stack) console.error(err.stack.split('\n').slice(1, 5).map(l => '      ' + l.trim()).join('\n'));
  process.exit(1);
}

/* Each component must have registered its defining listener. A dead bundle
   loads fine and registers none of these. */
const EXPECT = [
  ['navbar scroll state',   'window:scroll'],
  ['navbar menu toggle',    'navbar-toggle:click'],
  ['search typing',         'search-input:input'],
  ['search keyboard',       'search-input:keydown'],
  ['search shortcuts',      'document:keydown'],
  ['theme toggle click',    'theme-toggle:click'],
  ['theme change sync',     'window:themechange'],
  ['tab activation',        'tab-a:click'],
  ['tab keyboard',          'tab-a:keydown'],
  ['nav dropdown keyboard', 'navgroup-a:keydown'],
  ['copy-to-clipboard',     'copy-btn:click'],
  ['link prefetch',         'window:pointerover'],
  ['search result logging', 'search-results:click'],
  ['search hover select',   'search-results:pointermove'],
  ['calendar month arrows', 'navcal:click'],
  ['calendar wheel scroll', 'navcal:wheel'],
  ['doc filter typing',     'doc-filter:input'],
  ['doc filter clear',      'doc-filter:search'],
  ['analog clock starts',   'navclock-host:pointerenter'],
  ['analog clock stops',    'navclock-host:pointerleave'],
];

/* The animated placeholder is the one thing that schedules work at mount, so
   its timer is the proof it started. */
const EXPECT_TIMER = timers.length > 0;

let failed = 0;
console.log('\nWiring\n' + '-'.repeat(52));
for (const [label, key] of EXPECT) {
  const ok = listeners.includes(key);
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label.padEnd(24)} ${key}`);
}

/* Search logging must be genuinely off when unconfigured — an "opt-in" that
   still phones home is a privacy bug, not a feature flag. */
const bundle = code;
const enabled = /searchLog:\s*'(?!')/.test(bundle) || /searchLog:"[^"]+"/.test(bundle);
console.log(`${EXPECT_TIMER ? 'PASS' : 'FAIL'}  placeholder animation     scheduled (${timers.length} timer)`);
if (!EXPECT_TIMER) failed++;

console.log('');
console.log(`      search logging: ${enabled ? 'ENABLED (endpoint configured)' : 'OFF (no endpoint — nothing is sent)'}`);
if (beaconCalls.length && !enabled) {
  console.error('FAIL  beacon fired while search logging is disabled');
  failed++;
}

console.log('');
if (failed) {
  console.error(`SMOKE FAILED: ${failed} check(s) did not pass.`);
  process.exit(1);
}
console.log(`PASS  bundle executes and all ${EXPECT.length} handlers registered.`);

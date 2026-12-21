// universal/dom.js — the whole DOM helper surface. Keep it under 40 lines.

/** Escape interpolated content. Every *.html.js template MUST wrap untrusted
 *  or data-driven strings in this. */
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** Tagged template that escapes interpolations by default.
 *  Pass a pre-built markup string through `raw()` to opt out. */
const RAW = Symbol('raw');
export const raw = str => ({ [RAW]: String(str) });

export const html = (strings, ...values) =>
  strings.reduce((out, str, i) => {
    if (i === 0) return str;
    const v = values[i - 1];
    const piece = v == null ? ''
      : Array.isArray(v) ? v.map(x => (x && x[RAW]) ?? esc(x)).join('')
      : (v && v[RAW]) ?? esc(v);
    return out + piece + str;
  }, '');

export const qs  = (sel, root = document) => root.querySelector(sel);
export const qsa = (sel, root = document) => [...root.querySelectorAll(sel)];

/** Returns an unsubscribe fn so components can clean up in unmount(). */
export const on = (el, type, fn, opts) => {
  if (!el) return () => {};
  el.addEventListener(type, fn, opts);
  return () => el.removeEventListener(type, fn, opts);
};

/** Run a component mount only if its root exists on this page. */
export const mountIf = (sel, mount) => {
  const el = qs(sel);
  return el ? mount(el) : undefined;
};

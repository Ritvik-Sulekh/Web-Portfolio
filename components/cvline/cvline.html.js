// components/cvline/cvline.html.js — one row of the CV timeline.

import { esc } from '../../universal/dom.js';
import { SectionHead } from '../section/sub/sectionhead/sectionhead.html.js';
import { Prose } from '../prose/prose.html.js';

/* ── Duration badge ────────────────────────────────────────────────────────
   Computed here, at build time, so the badge ships as plain text — zero
   client JS. One endpoint of a span is "Apr 2023" (exact month), "2023"
   (year only, month unknown) or "Present" (the build's own month).

   Month arithmetic is inclusive when BOTH ends name a month — "Mar 2025 to
   Apr 2025" is two calendar months, not one — and a plain difference when
   they don't — "2021 to 2024" is three years, not four. Each idiom reads
   right under its own counting. */
const MON = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5,
              jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };

/** One endpoint -> {y, m, exact} or null when it doesn't read as a date. */
function side(text, now) {
  const s = String(text).trim();
  if (/^present$/i.test(s)) return { y: now.getFullYear(), m: now.getMonth(), exact: true };
  let m = s.match(/^([A-Za-z]{3,})\s+(\d{4})$/);
  if (m) {
    const mi = MON[m[1].slice(0, 3).toLowerCase()];
    if (mi !== undefined) return { y: +m[2], m: mi, exact: true };
  }
  m = s.match(/^(\d{4})$/);
  if (m) return { y: +m[1], m: 0, exact: false };
  return null;
}

/** "2021 to 2024" -> "3 yrs". "" when the string isn't a span. */
function duration(date, now = new Date()) {
  const parts = String(date).split(/\s+to\s+/i);
  if (parts.length !== 2) return '';
  const a = side(parts[0], now);
  const b = side(parts[1], now);
  if (!a || !b) return '';
  let months = (b.y * 12 + b.m) - (a.y * 12 + a.m);
  if (a.exact && b.exact) months += 1;
  if (months < 1) return '';
  if (months >= 12) {
    const y = Math.floor(months / 12);
    return y + (y === 1 ? ' yr' : ' yrs');
  }
  return months + (months === 1 ? ' mo' : ' mos');
}

/** True when the text reads as a date: "2016", "Apr 2023", "2023 to 2024",
    "Present", "Apr 2023 to Present". */
function isDate(text) {
  const now = new Date();
  return String(text).split(/\s+to\s+/i).every(p => side(p, now) !== null);
}

/** "Final Year, 2023 to 2024" -> role left, date right on one line. A
    title whose tail after the last comma is not a date stays whole.
    `level` demotes the heading when the row nests under a group label. */
function posTitle(title, level = 3) {
  const s = String(title);
  const H = `h${level}`;
  const i = s.lastIndexOf(',');
  if (i > 0) {
    const tail = s.slice(i + 1).trim();
    if (tail && isDate(tail)) {
      return `<${H} class="u-eyebrow cvline__pos"><span>${esc(s.slice(0, i).trim())}</span><span class="cvline__pos-date">${esc(tail)}</span></${H}>`;
    }
  }
  return `<${H} class="u-eyebrow">${esc(s)}</${H}>`;
}

/**
 * One dated block as a sub-card: the role/date split as its header, the
 * bullets below inside .prose so list styling is unchanged. Positions with
 * no bullets (the PoRs entries) render header-only.
 *
 * @param {{title:string, points?:string[], level?:3|4}} p
 */
function sub({ title = '', points = [], level = 3 } = {}) {
  const list = points.length
    ? `\n    ${Prose.html({ body: Prose.list(points) })}` : '';
  return `<div class="cvline__sub">
    ${posTitle(title, level)}${list}
  </div>`;
}

/** The stack of sub-cards inside one row's card. */
function subs(list = []) {
  return `<div class="cvline__subs">${list.map(sub).join('')}</div>`;
}

/** Positions grouped by `group`, first-appearance order (the PoRs layout):
    each group is a label over its OWN stack of sub-cards, so the pink
    nth-child rhythm counts within the group. Grouped roles demote to h4
    under the group's h3 (h1 page → h2 org → h3 group → h4 role). */
function groups(list = []) {
  const order = [];
  const map = new Map();
  list.forEach(p => {
    const key = p.group || '';
    if (!map.has(key)) { map.set(key, []); order.push(key); }
    map.get(key).push(p);
  });
  const body = order.map(key => key
    ? `<div class="cvline__group">
    <h3 class="u-eyebrow">${esc(key)}</h3>
    <div class="cvline__subs">${map.get(key).map(p => sub({ ...p, level: 4 })).join('')}</div>
  </div>`
    : map.get(key).map(p => sub(p)).join('')).join('');
  return `<div class="cvline__subs">${body}</div>`;
}

/**
 * The row: [date + duration badge] [card(head, tags, sub-cards)].
 * The head keeps the SectionHead markup so the h2 and its card sizing are
 * byte-identical to the old cards (sidebar TOC and anchors unchanged).
 * A `positions` array auto-detects grouping: any `group` field switches the
 * whole stack to the grouped layout.
 *
 * @param {{date?:string, eyebrow?:string, title?:string, lead?:string,
 *          tags?:string, positions?:object[], body?:string}} p
 */
export const Cvline = {
  html({ date = '', eyebrow, title, lead, tags = '', positions, body = '' } = {}) {
    const dur = duration(date);
    const inner = !positions ? body
      : positions.some(p => p.group) ? groups(positions)
      : subs(positions);
    return `<div class="cvline">
  <div class="cvline__when">
    <span class="cvline__date">${esc(date)}</span>${dur ? `
    <span class="cvline__dur">${esc(dur)}</span>` : ''}
  </div>
  <div class="cvline__card">
    ${SectionHead.html({ eyebrow, title, lead, level: 2 })}
    ${tags}
    ${inner}
  </div>
</div>`;
  },

  sub,
  subs,
  groups,
};

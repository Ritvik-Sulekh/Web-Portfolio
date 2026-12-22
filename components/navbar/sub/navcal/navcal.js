// components/navbar/sub/navcal/navcal.js
//
// Current month, Monday-first, today marked. Arrows or a scroll wheel move
// between months; leaving the clock resets to today so it never reopens on a
// month the visitor last wandered to.

import { qs, on } from '../../../../universal/dom.js';
import { mount as mountDial } from '../navdial/navdial.js';

const MONTH = new Intl.DateTimeFormat(undefined, { month: 'long', year: 'numeric' });
const DOW = new Intl.DateTimeFormat(undefined, { weekday: 'narrow' });

export function mount(root = document) {
  const el = qs('.navcal', root);
  if (!el) return () => {};

  const label = qs('.navcal__month', el);
  const grid = qs('.navcal__grid', el);

  // 1 Jan 2024 was a Monday, so this yields Mon..Sun in the visitor's locale.
  qs('.navcal__dow', el).innerHTML =
    Array.from({ length: 7 }, (_, i) => `<span>${DOW.format(new Date(2024, 0, 1 + i))}</span>`).join('');

  let cursor = new Date();

  const draw = () => {
    const y = cursor.getFullYear();
    const m = cursor.getMonth();
    const lead = (new Date(y, m, 1).getDay() + 6) % 7;   // Monday-first offset
    const days = new Date(y, m + 1, 0).getDate();
    const now = new Date();
    const thisMonth = now.getFullYear() === y && now.getMonth() === m;

    label.textContent = MONTH.format(cursor);
    grid.innerHTML =
      '<span></span>'.repeat(lead) +
      Array.from({ length: days }, (_, i) => {
        const d = i + 1;
        const today = thisMonth && now.getDate() === d;
        return `<span${today ? ' class="navcal__today"' : ''}>${d}</span>`;
      }).join('');
  };

  const step = n => { cursor = new Date(cursor.getFullYear(), cursor.getMonth() + n, 1); draw(); };

  const offs = [
    on(el, 'click', e => {
      const b = e.target.closest('.navcal__nav');
      if (b) step(Number(b.dataset.step));
    }),
    on(el, 'wheel', e => { e.preventDefault(); step(e.deltaY > 0 ? 1 : -1); }, { passive: false }),
    // Reset when the pointer leaves the clock, so it always reopens on today.
    on(el.parentElement, 'pointerleave', () => { cursor = new Date(); draw(); }),
  ];

  const offDial = mountDial(root);

  draw();
  return () => { offs.forEach(o => o()); offDial(); };
}

// components/tenure/tenure.js
//
// One behaviour: keep the "total experience" figure honest and alive. It reads
// the spans the build embedded, recomputes against the VIEWER's clock (so an
// in-role figure grows month over month), and counts up to the result once it
// scrolls into view. With reduced-motion it simply sets the final value.

import { qsa } from '../../universal/dom.js';
import { totalMonths, formatMonths } from '../../universal/tenure.js';

export function mount(root = document) {
  const blocks = qsa('.tenure[data-tenure]', root);
  if (!blocks.length) return () => {};

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  for (const block of blocks) {
    const out = block.querySelector('[data-tenure-value]');
    if (!out) continue;

    let spans;
    try { spans = JSON.parse(block.dataset.tenure); } catch { continue; }
    const target = totalMonths(spans);           // live, against today

    if (still) { out.textContent = formatMonths(target); continue; }

    const dur = 700, t0 = performance.now();
    const step = now => {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);       // ease-out cubic
      out.textContent = formatMonths(Math.round(eased * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  return () => {};
}

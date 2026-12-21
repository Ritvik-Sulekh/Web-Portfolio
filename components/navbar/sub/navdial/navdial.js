// components/navbar/sub/navdial/navdial.js
//
// Ticks ONLY while the popover is open. The dial is inside a hover panel, so a
// permanent one-second timer would run on all 17 pages to animate something
// nobody is looking at. Pointer and focus both start it, matching how the panel
// itself opens.

import { qs, on } from '../../../../universal/dom.js';

export function mount(root = document) {
  const dial = qs('.navdial', root);
  if (!dial) return () => {};

  const host = dial.closest?.('.navclock') ?? qs('.navclock', root);
  const hour = qs('.navdial__hour', dial);
  const min  = qs('.navdial__min', dial);
  const sec  = qs('.navdial__sec', dial);
  if (!host || !hour || !min || !sec) return () => {};

  let timer = null;

  const point = (el, deg) => el.setAttribute('transform', `rotate(${deg.toFixed(2)} 50 50)`);

  const draw = () => {
    const n = new Date();
    const s = n.getSeconds(), m = n.getMinutes(), h = n.getHours();
    point(sec, s * 6);
    // Minute and hour creep rather than jumping, which is what a real dial does
    // and what makes a static screenshot of it look right.
    point(min, m * 6 + s * 0.1);
    point(hour, (h % 12) * 30 + m * 0.5);
  };

  const tick = () => {
    draw();
    // Align to the next second rather than adding 1000ms, so the hand never
    // drifts a fraction late and then skips to catch up.
    timer = setTimeout(tick, 1000 - new Date().getMilliseconds());
  };

  const start = () => { if (timer === null) tick(); };
  const stop = () => { clearTimeout(timer); timer = null; };

  const offs = [
    on(host, 'pointerenter', start),
    on(host, 'pointerleave', stop),
    on(host, 'focusin', start),
    on(host, 'focusout', stop),
  ];

  draw();   // correct before the first open, not stuck at 12:00
  return () => { stop(); offs.forEach(o => o()); };
}

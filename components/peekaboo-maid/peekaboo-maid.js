// components/peekaboo-maid/peekaboo-maid.js
//
// One behaviour: the maid's eyes follow the reader. The pointer position
// is eased toward a small pupil offset (lerp 0.13, as the prototype), so
// the gaze slides instead of snapping.
//
// Reduced motion skips the loop outright: the site-wide brake in
// base.css already parks her CSS animation, and running a tracking loop
// against a frozen drawing would be motion the reader asked not to have.
// On the 17 pages with no maid this is a no-op — the selector misses and
// mount returns before touching anything (the pattern tenure.js uses).

export function mount() {
  const girl = document.querySelector('.maid');
  if (!girl) return () => {};
  const pupils = girl.querySelector('.pupils');
  if (!pupils) return () => {};
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};

  let tx = 0, ty = 0, cx = 0, cy = 0;

  const aim = e => {
    const r = girl.getBoundingClientRect();
    const gx = r.left + r.width * 0.5;
    const gy = r.top + r.height * 0.20;
    const dx = e.clientX - gx;
    const dy = e.clientY - gy;
    const d = Math.sqrt(dx * dx + dy * dy) || 1;
    const k = Math.min(1, d / 300);
    tx = (dx / d) * 4.2 * k;
    ty = (dy / d) * 3.4 * k;
  };

  const center = () => { tx = 0; ty = 0; };

  let raf = 0;
  const loop = () => {
    cx += (tx - cx) * 0.13;
    cy += (ty - cy) * 0.13;
    pupils.style.transform = 'translate(' + cx.toFixed(2) + 'px,' + cy.toFixed(2) + 'px)';
    raf = requestAnimationFrame(loop);
  };

  window.addEventListener('pointermove', aim, { passive: true });
  window.addEventListener('pointerleave', center);
  raf = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('pointermove', aim);
    window.removeEventListener('pointerleave', center);
  };
}

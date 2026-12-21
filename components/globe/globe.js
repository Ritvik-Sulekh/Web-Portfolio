// components/globe/globe.js — a hand-rolled canvas globe, no library: an
// orthographic projection plus a point-in-polygon land test, together under
// 50 lines. Colours are read from the L3 tokens at draw time (see below),
// so the globe repaints on a theme change like every other component.

import { qsa, on } from '../../universal/dom.js';

// Continent outlines, decimated to the vertices that still read as a
// silhouette at ~200px — the source data carried roughly twice as many
// points, which a canvas this size cannot show anyway (D-globe-1).
const CONTINENTS = [
  [[-168,66],[-140,60],[-125,49],[-117,32],[-97,16],[-83,9],[-80,10],[-95,20],
   [-81,25],[-75,35],[-65,45],[-60,58],[-80,62],[-100,68],[-130,70],[-165,68],[-168,66]],
  [[-52,60],[-22,70],[-45,83],[-68,70],[-52,60]],
  [[-79,9],[-79,-2],[-75,-15],[-70,-25],[-73,-40],[-68,-55],[-58,-45],[-48,-25],
   [-35,-6],[-50,0],[-65,10],[-79,9]],
  [[-9,38],[-5,48],[8,54],[15,63],[30,68],[38,60],[35,45],[23,38],[10,38],[0,36],[-9,38]],
  [[35,70],[60,68],[90,70],[130,70],[170,65],[160,52],[135,35],[120,25],[100,5],
   [90,10],[73,15],[60,25],[42,32],[35,40],[30,45],[45,65],[35,70]],
  [[-17,15],[-10,5],[0,6],[9,2],[12,-10],[20,-34],[35,-20],[41,10],[35,20],
   [20,32],[5,36],[-10,32],[-17,15]],
  [[113,-22],[122,-18],[137,-12],[148,-20],[153,-28],[144,-38],[132,-32],[115,-33],[113,-22]],
];

function pointInPoly(lon, lat, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (((yi > lat) !== (yj > lat)) && (lon < (xj - xi) * (lat - yi) / (yj - yi) + xi)) inside = !inside;
  }
  return inside;
}
const isLand = (lat, lon) => CONTINENTS.some(p => pointInPoly(lon, lat, p));

/* A custom property only settles to a real colour once a real (non-custom)
   property reads it — light-dark()/var() chains stay unparsed text
   otherwise — so this borrows a hidden probe element's own `color`. That
   string isn't always `rgb(...)`, though: --color-accent-soft is a
   color-mix() and Chrome/Edge serialise its computed value as `oklab(...)`,
   whose tiny L/a/b numbers a naive digit-regex would mistake for 0-255 RGB
   (reading them as one turned the ocean glow black). A 1x1 canvas swatch
   parses ANY valid CSS colour the same way `fillStyle` always does and hands
   back real 0-255 RGB no matter the notation. */
function rgbOf(swatch, probe, name) {
  probe.style.color = `var(${name})`;
  swatch.fillStyle = getComputedStyle(probe).color;
  swatch.fillRect(0, 0, 1, 1);
  return swatch.getImageData(0, 0, 1, 1).data.slice(0, 3).join(',');
}

function startGlobe(canvas) {
  const ctx = canvas.getContext('2d');
  const tip = document.getElementById(canvas.id + '-tip');
  // Appended INSIDE .globe, not body: the custom properties it reads are
  // scoped to that element, and a probe outside it sees no --globe-* value
  // at all — which resolved `color` to plain black (D-globe-2).
  const probe = document.createElement('span');
  probe.style.cssText = 'position:absolute;opacity:0;pointer-events:none';
  canvas.closest('.globe').append(probe);
  const swatch = document.createElement('canvas').getContext('2d', { willReadFrequently: true });

  const TAU = Math.PI * 2;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const W = canvas.clientWidth || canvas.width, H = W, cx = W / 2, cy = H / 2, R = W * 0.4;
  canvas.width = W * dpr; canvas.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  let oceanA, oceanB, ring, land, marker, halo, stipple;

  function readColors() {
    oceanA  = rgbOf(swatch, probe, '--globe-ocean-a');
    oceanB  = rgbOf(swatch, probe, '--globe-ocean-b');
    ring    = rgbOf(swatch, probe, '--globe-ring');
    land    = rgbOf(swatch, probe, '--globe-land');
    marker  = rgbOf(swatch, probe, '--globe-marker');
    halo    = rgbOf(swatch, probe, '--globe-marker-halo');
    stipple = rgbOf(swatch, probe, '--globe-stipple');
  }

  const markers = JSON.parse(canvas.dataset.markers || '[]');
  let yaw = -(Number(canvas.dataset.lon) || 0) * Math.PI / 180;
  let pitch = -(Number(canvas.dataset.lat) || 0) * Math.PI / 180;
  let dragging = false, lastX = 0, lastY = 0, projected = [], pulse = 0;
  // Honour the OS "reduce motion" setting: the idle spin and the marker pulse
  // are decorative, so they freeze for anyone who asked for less motion. Drag
  // and theme changes still redraw, so the globe stays correct and usable.
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function project(lat, lon) {
    const phi = lat * Math.PI / 180, theta = lon * Math.PI / 180 + yaw;
    const x = Math.cos(phi) * Math.sin(theta), y = -Math.sin(phi), z = Math.cos(phi) * Math.cos(theta);
    const y2 = y * Math.cos(pitch) - z * Math.sin(pitch);
    const z2 = y * Math.sin(pitch) + z * Math.cos(pitch);
    return { x: x * R, y: y2 * R, z: z2, visible: z2 > -0.15 };
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    const glow = ctx.createRadialGradient(cx - R * .3, cy - R * .35, R * .1, cx, cy, R);
    glow.addColorStop(0, `rgb(${oceanA})`);
    glow.addColorStop(1, `rgb(${oceanB})`);
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU);
    ctx.fillStyle = glow; ctx.fill();
    ctx.lineWidth = 1; ctx.strokeStyle = `rgb(${ring})`; ctx.stroke();

    // A bare gradient reads as a flat disc; a dot texture over BOTH ocean and
    // land is what makes it read as a globe rather than a coloured circle.
    for (let la = -80; la <= 80; la += 4) {
      for (let lo = -180; lo < 180; lo += 4) {
        const p = project(la, lo);
        if (!p.visible) continue;
        const depth = (p.z + 1) / 2;
        const onLand = isLand(la, lo);
        ctx.beginPath();
        ctx.arc(cx + p.x, cy + p.y, (onLand ? 1.9 : 1.1) * (.55 + .45 * depth), 0, TAU);
        ctx.fillStyle = onLand
          ? `rgba(${land},${.75 + .25 * depth})`
          : `rgba(${stipple},${.4 + .3 * depth})`;
        ctx.fill();
      }
    }

    projected = markers.map(m => ({ ...m, ...project(m.lat, m.lon) }));
    projected.forEach((m, i) => {
      if (!m.visible) return;
      const depth = (m.z + 1) / 2;
      const a = .55 + .45 * depth;              // fade toward the limb
      const px = cx + m.x, py = cy + m.y;

      // Expanding "you are here" pulse, staggered per marker so two pins don't
      // blink in lockstep. Skipped entirely under reduced-motion.
      if (!still) {
        const t = (pulse + i * 0.4) % 1;
        ctx.beginPath(); ctx.arc(px, py, 2.5 + t * 8, 0, TAU);
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = `rgba(${halo},${(1 - t) * .5 * a})`;
        ctx.stroke();
      }

      // Soft static halo so the pin lifts off the surface even when still.
      const g = ctx.createRadialGradient(px, py, 0, px, py, 5.5);
      g.addColorStop(0, `rgba(${halo},${.7 * a})`);
      g.addColorStop(1, `rgba(${halo},0)`);
      ctx.beginPath(); ctx.arc(px, py, 5.5, 0, TAU);
      ctx.fillStyle = g; ctx.fill();

      // Vivid core — the brand pink — so a location reads at a glance.
      ctx.beginPath(); ctx.arc(px, py, 2.4, 0, TAU);
      ctx.fillStyle = `rgba(${marker},${.95 * a})`; ctx.fill();
    });
  }

  readColors(); draw();
  // Idle spin + pulse advance. Frozen entirely under reduced-motion (drag and
  // theme handlers above still call draw(), so the globe stays live to input).
  const idle = still ? null : setInterval(() => {
    if (!dragging) { yaw += .003; pulse = (pulse + .015) % 1; draw(); }
  }, 50);

  const offs = [
    on(canvas, 'pointerdown', e => {
      dragging = true; canvas.setPointerCapture(e.pointerId);
      lastX = e.clientX; lastY = e.clientY;
    }),
    on(canvas, 'pointerup', () => { dragging = false; }),
    on(canvas, 'pointermove', e => {
      if (dragging) {
        yaw += (e.clientX - lastX) * .006;
        pitch = Math.max(-1, Math.min(1, pitch + (e.clientY - lastY) * .006));
        lastX = e.clientX; lastY = e.clientY;
        draw();
      }
      if (!tip) return;
      const r = canvas.getBoundingClientRect();
      const mx = e.clientX - r.left, my = e.clientY - r.top;
      const hit = projected.find(m => m.visible && Math.hypot(cx + m.x - mx, cy + m.y - my) < 10);
      tip.style.opacity = hit ? 1 : 0;
      if (hit) { tip.style.left = `${cx + hit.x}px`; tip.style.top = `${cy + hit.y}px`; tip.textContent = hit.label; }
    }),
    on(window, 'themechange', () => { readColors(); draw(); }),
  ];

  return () => { clearInterval(idle); probe.remove(); offs.forEach(o => o()); };
}

export function mount(root = document) {
  const offs = qsa('.globe__canvas', root).map(startGlobe);
  return () => offs.forEach(off => off && off());
}

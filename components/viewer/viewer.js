// components/viewer/viewer.js — open/close for the document viewer overlay.
//
// One delegated listener pair serves every [data-view] button on the page:
// the DocFinder card actions and the certification chips alike, with no
// per-button wiring. The iframe receives its src only on open and loses it
// on close, so the first load of a page costs nothing until a reader clicks.
//
// Close paths: backdrop, the ✕, and Escape. Focus returns to the button
// that opened the viewer, and Tab cycles inside the dialog while it is up.

export function mount() {
  const root = document.querySelector('#viewer');
  if (!root) return;

  const frame = root.querySelector('.viewer__frame');
  const title = root.querySelector('#viewer-title');
  const veil = root.querySelector('[data-viewer-veil]');
  let opener = null;

  const open = btn => {
    const url = btn.getAttribute('data-view');
    if (!url) return;
    title.textContent = btn.getAttribute('data-view-title') || 'Preview';
    frame.src = url;
    // Google's "open in Drive" button exists only on Drive's own viewer, so
    // the veil is raised for those srcs and left down for every other embed.
    veil.hidden = !url.includes('drive.google.com');
    // A Slides deck's 36px player bar rides the frame's bottom edge. Nothing
    // in the registry opens a deck in here any more (they route to
    // slides.html), but any future presentation src still gets the clip.
    frame.toggleAttribute('data-deck', url.includes('docs.google.com/presentation'));
    root.hidden = false;
    document.documentElement.classList.add('viewer-locked');
    opener = btn;
    root.querySelector('.viewer__acts button').focus();
  };

  const close = () => {
    if (root.hidden) return;
    root.hidden = true;
    frame.removeAttribute('src');
    frame.removeAttribute('data-deck');
    veil.hidden = true;
    document.documentElement.classList.remove('viewer-locked');
    if (opener) opener.focus();
    opener = null;
  };

  const onClick = e => {
    const view = e.target.closest?.('[data-view]');
    if (view) { e.preventDefault(); open(view); return; }
    if (e.target.closest?.('[data-viewer-close]')) close();
  };

  const onKey = e => {
    if (root.hidden) return;
    if (e.key === 'Escape') { close(); return; }
    if (e.key !== 'Tab') return;
    // Focus cycle: keep Tab inside the dialog (aria-modal alone does not).
    const items = [...root.querySelectorAll('a[href], button')];
    const first = items[0];
    const last = items[items.length - 1];
    if (!root.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };

  document.addEventListener('click', onClick);
  document.addEventListener('keydown', onKey);
  return () => {
    document.removeEventListener('click', onClick);
    document.removeEventListener('keydown', onKey);
  };
}

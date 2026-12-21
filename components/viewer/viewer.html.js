// components/viewer/viewer.html.js — markup for the full-screen document
// viewer. Rendered once per page that has something to view (Certifications,
// Case Competitions, Projects); viewer.js does the behaviour.
//
// The panel wears the blogproofs chrome on purpose (R1): radius-4, hairline,
// soft shadow, so a document opening over the page reads as the same frame
// family as the proof galleries. The iframe gets no `src` here — it is set on
// open and cleared on close, so a page fetches nothing until a reader asks
// to see a document.
//
// The bar carries the title and the ✕ only: the "open in a new tab" button
// was removed (user decision 2026-12-13), so backdrop, ✕ and Escape are the
// three ways out and the panel offers no route to a full tab.

import { icon } from '../../universal/icons.js';

export const Viewer = {
  html() {
    return `<div class="viewer" id="viewer" hidden>
  <div class="viewer__backdrop" data-viewer-close></div>
  <div class="viewer__panel" role="dialog" aria-modal="true" aria-labelledby="viewer-title">
    <div class="viewer__bar">
      <span class="viewer__title" id="viewer-title"></span>
      <div class="viewer__acts">
        <button class="btn btn--ghost btn--sm" type="button" data-viewer-close
                aria-label="Close viewer">${icon('close')}</button>
      </div>
    </div>
    <div class="viewer__slot">
      <iframe class="viewer__frame" title="Document preview"></iframe>
      <!-- Hides Google's "open in Drive" button, which sits 16px in and 12px
           down inside the frame. It is cross-origin, so it cannot be styled
           away from inside the iframe; this patch is anchored to the slot's
           top-right corner instead. viewer.js reveals it only when the src is
           a drive.google.com URL, so other embeds are left alone. -->
      <div class="viewer__veil" data-viewer-veil hidden></div>
    </div>
  </div>
</div>`;
  },
};

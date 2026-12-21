// components/panel/panel.html.js

/**
 * A fixed right-side panel that shows the current page's sections with
 * scroll-spy highlighting. Collapses to a thin strip; expands on toggle.
 * The nav list is populated at runtime by panel.js.
 */
export const Panel = {
  html() {
    return `<aside class="panel panel--collapsed" id="page-panel" aria-label="Page sections">
  <button class="panel__toggle" type="button" aria-label="Toggle sidebar" aria-expanded="false" aria-controls="panel-nav">
    <span class="panel__toggleicon" aria-hidden="true"></span>
  </button>
  <nav class="panel__nav" id="panel-nav">
    <p class="panel__title">On this page</p>
    <ul class="panel__list" id="panel-list"></ul>
  </nav>
</aside>`;
  },
};

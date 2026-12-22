// components/navbar/sub/searchbar/searchbar.html.js
// ARIA combobox pattern. The listbox is filled by searchbar.js.

import { icon } from '../../../../universal/icons.js';
import { href } from '../../../../universal/pages.js';

export const SearchBar = {
  html() {
    // The field is a <label>, so a click or tap anywhere on the circle focuses
    // the input and CSS :focus-within expands it. No JS, and the icon is a
    // real hit target rather than decoration next to one.
    return `<div class="searchbar">
  <label class="searchbar__field" for="site-search">
    ${icon('search', { size: '1.1em' })}
    <input class="searchbar__input" type="search" id="site-search"
           placeholder="Search..." autocomplete="off" spellcheck="false"
           role="combobox" aria-expanded="false" aria-controls="search-results"
           aria-autocomplete="list" aria-label="Search all pages">
    <span class="searchbar__kbd" aria-hidden="true">Ctrl+K</span>
  </label>
  <a class="btn btn--quiet btn--sm searchbar__fallback" href="${href('index')}">Browse pages</a>
  <div class="searchbar__overlay" id="search-overlay" hidden></div>
  <div class="searchbar__modal" id="search-results" role="dialog" aria-modal="true"
       aria-label="Search" hidden>
    <div class="searchbar__modalsearch">
      <svg width="1.25em" height="1.25em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/></svg>
      <input class="searchbar__panelinput" type="search" id="panel-search"
             placeholder="What are you looking for?" autocomplete="off" spellcheck="false"
             aria-label="Search pages">
      <button class="searchbar__close" type="button" aria-label="Close search">
        <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
      </button>
    </div>
    <div class="searchbar__modalresults" id="panel-results"></div>
  </div>
  <p class="u-visually-hidden" role="status" aria-live="polite" id="search-status"></p>
</div>`;
  },
};

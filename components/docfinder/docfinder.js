// components/docfinder/docfinder.js
//
// One behaviour: hide the cards that do not match. No selection state, no panel
// swapping, no data — the cards are already in the DOM and each carries its own
// searchable text in `data-find`.
//
// Two refinements ride along (Batch 5): themed group bars are collapsible and
// collapsed by default (a search opens the groups that hold matches and
// restores the reader's own open/closed choice when it clears), and the
// shortcuts `/` (jump to the search) and `Esc` (clear it) work on whichever
// finder the page has.

import { qsa, on } from '../../universal/dom.js';
import { readQuery, locate, flash } from '../../universal/deeplink.js';

export function mount(root = document) {
  const finders = qsa('.docfinder', root);
  if (!finders.length) return () => {};

  const offs = [];

  for (const finder of finders) {
    const input = finder.querySelector('.docfinder__input');
    const empty = finder.querySelector('.docfinder__empty');
    const count = finder.querySelector('.docfinder__count');
    if (!input) continue;

    const items = qsa('.docfinder__item', finder);
    // Optional section wrappers (Certifications groups its cards under themed
    // headings). Empty on every other page, so the loops below are no-ops there.
    const groups = qsa('.docfinder__group', finder);
    const total = items.length;

    /* The group's OWN disclosure, and only that: row CARDS also carry a
       <details> deeper in the tree, and taking the first descendant would
       toggle a card instead of the bar. `:scope >` pins it to the child. */
    const groupDisc = g => g.querySelector(':scope > details');

    /* Remember the reader's own choice on a real click only: a programmatic
       open during search fires no click, so the search never overwrites it. */
    for (const group of groups) {
      const disc = groupDisc(group);
      const summary = disc && disc.querySelector('summary');
      if (summary) {
        offs.push(on(summary, 'click', () => {
          group.dataset.userOpen = String(!disc.open);
        }));
      }
    }

    const apply = () => {
      const q = input.value.trim().toLowerCase();
      let shown = 0;
      for (const item of items) {
        const hit = !q || item.dataset.find.includes(q);
        item.hidden = !hit;
        if (hit) shown++;
        // A collapsed row that MATCHES would show its title but hide the
        // content the reader searched for (Batch 3b): open it while a query
        // is active, close it again when the query clears (row cards start
        // closed). Flat cards have no <details>, so this is a no-op there.
        const disc = item.querySelector('details');
        if (disc) disc.open = q ? hit : false;
      }
      // A section whose cards are ALL filtered out takes its heading with it, so
      // a narrow search never leaves a lone heading stranded over empty space.
      // While a query is active the surviving BARS open themselves; clearing
      // restores whatever the reader had opened or closed by hand (userOpen).
      for (const group of groups) {
        const visible = group.querySelector('.docfinder__item:not([hidden])');
        group.hidden = !visible;
        const disc = groupDisc(group);
        if (disc) disc.open = q ? Boolean(visible) : group.dataset.userOpen === 'true';
      }
      if (empty) empty.hidden = shown > 0;
      // Announced politely, so a screen-reader user learns the list changed.
      // The total is always on screen ("8 entries"); the ratio only while a
      // query is active ("3 of 8"), so load reads as the size of the list.
      if (count) count.textContent = q ? `${shown} of ${total}` : `${total} entries`;
      return shown;
    };

    offs.push(on(input, 'input', apply));
    // A search input's native clear button fires `search`, not `input`.
    offs.push(on(input, 'search', apply));
    // Once on mount, so the count reads "N entries" before any typing (the
    // load state is the size of the list, not an empty box). Every group and
    // row card starts closed in the markup, so this first pass changes no
    // disclosure state.
    apply();

    /* A `#q=<term>` arrives with the navigation from the navbar search, so
       the reader lands on the match instead of the top of the page. The term
       goes into the box and the apply() above does for it exactly what typing
       would: open the bars that hold it, open the cards, count them. A term
       with no CARD behind it is page prose or a page name, so the box is
       cleared again and the generic locator takes over — a page that does
       contain the word must never show "Nothing matches that." for it. */
    const term = readQuery();
    if (term) {
      input.value = term;
      if (apply()) {
        const first = items.find(i => !i.hidden);
        flash(first?.querySelector('.card') || first);
      } else {
        input.value = '';
        apply();
        locate(term);
      }
    }

    /* `/` jumps to the search from anywhere on the page; `Esc` clears it and
       steps aside. The editable guard keeps a slash typed into any other
       field there instead of stealing focus (Batch 5). */
    const editable = el => el && (
      el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
    offs.push(on(document, 'keydown', e => {
      if (e.key === '/' && !editable(document.activeElement)) {
        e.preventDefault();
        input.focus();
      } else if (e.key === 'Escape' && document.activeElement === input) {
        input.value = '';
        apply();
        input.blur();
      }
    }));
  }

  return () => offs.forEach(o => o());
}

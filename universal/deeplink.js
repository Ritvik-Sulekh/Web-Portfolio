// universal/deeplink.js — land the reader ON the match, not just the page.
//
// The navbar search knows which page a word lives on; this carries the word
// itself across the navigation as a `#q=<term>` fragment. Nothing here knows
// any keyword, page or card: the term is matched as plain text against what
// is already rendered, so every word on the site routes itself the same way
// and no page has to opt in. The fragment stays in the address bar afterwards,
// which makes a search result a link someone else can open.
//
//   readQuery() / queryHash()  the fragment, in both directions
//   flash()                    the landing itself: scroll, wash, fade back
//   locate()                   find the term in <main>, open what hides it,
//                              then flash it — used directly on pages with no
//                              finder, and as the finder's fallback

/** The term carried in the fragment, decoded and lowercased; '' when absent. */
export const readQuery = () => {
  const h = location.hash || '';
  if (!h.startsWith('#q=')) return '';
  try {
    return decodeURIComponent(h.slice(3)).trim().toLowerCase();
  } catch {
    return '';
  }
};

/** The fragment for a term; '' when there is nothing to look for. */
export const queryHash = term => {
  const t = String(term ?? '').trim();
  return t ? `#q=${encodeURIComponent(t)}` : '';
};

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Scroll an element into view and wash it briefly, so the eye has somewhere
 *  to go after the scroll. The wash is a transition, so motion.css's kill
 *  switch already flattens it to a static tint for reduced-motion readers. */
export const flash = el => {
  if (!el) return;
  el.scrollIntoView({ block: 'center', behavior: calm() ? 'auto' : 'smooth' });
  el.classList.add('u-flash');
  setTimeout(() => el.classList.remove('u-flash'), 4000);
};

/** Open every disclosure and tab panel between the root and `el`: a match
 *  inside a closed group bar or an inactive panel has no box to scroll to
 *  until it has been revealed. Ancestors only — nothing else on the page
 *  changes state. */
const reveal = el => {
  for (let n = el.parentElement; n; n = n.parentElement) {
    if (n === document.body) return;
    if (n.tagName === 'DETAILS') n.open = true;
    else if (n.getAttribute('role') === 'tabpanel' && n.hidden) {
      const id = n.id;
      const tab = id && document.querySelector(
        `[role="tab"][aria-controls="${CSS.escape(id)}"]`);
      if (tab) tab.click();
    }
  }
};

/** The first rendered run of `term` in <main>, revealed and flashed. Returns
 *  false when the word is not on this page at all, so the caller can leave
 *  the page alone instead of showing a cue that points nowhere. */
export const locate = term => {
  if (!term) return false;
  const main = document.querySelector('main');
  if (!main) return false;

  const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (!node.nodeValue.toLowerCase().includes(term)) continue;
    const el = node.parentElement;
    if (!el || /^(?:SCRIPT|STYLE|NOSCRIPT)$/.test(el.tagName)) continue;
    reveal(el);
    if (!el.getClientRects().length) continue;   // still hidden: keep looking
    // The CARD the word sits in is what gets marked, not the run of text:
    // a reader scanning a page is looking for a box to go to. Falls back to
    // the element itself where there is no card around it (a heading, a
    // paragraph of prose, a fact row).
    flash(el.closest('.card, .docfinder__item, article') || el);
    return true;
  }
  return false;
};

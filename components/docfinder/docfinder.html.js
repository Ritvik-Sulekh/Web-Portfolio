// components/docfinder/docfinder.html.js
//
// A filter box over a grid of cards. Used for Drive files (Résumé,
// Certifications, Case Competitions, Projects), for internal pages (Blogs) and
// for items with no link at all (Publications) — one component, because the
// filtering and the card grid are identical in all three cases and only the
// destination differs.
//
// It renders through the existing `card` component rather than inventing card
// markup (R1), so these look and behave like every other card on the site.
//
// The filter input has no folder of its own: it exists only to filter this grid
// and ships no tokens (D2).

import { esc } from '../../universal/dom.js';
import { icon } from '../../universal/icons.js';
import { Card } from '../card/card.html.js';
import { docHref, docDownload, drivePreview, isUnset } from '../../universal/docs.js';
import { requestHref } from '../../universal/pages.js';

/* An absolute http(s) URL is a genuinely different destination and always
   opens in a new tab, whichever field it arrived through. `href` is used for
   both an internal page (Blogs, via pages.js `href()` — a relative path, so
   this is false) AND Let's Connect's routes, which mix mailto:/tel: with real
   external sites (LinkedIn, GitHub, wa.me) — testing the field name alone
   used to mark every one of those same-tab, including the ones that are not. */
const isAbsoluteUrl = href => /^https?:\/\//.test(href);

/* Where a card points, and whether it is waiting on configuration.
     href    an internal page, or any full route (Let's Connect)
     url     any external address  -> new tab
     drive   a Drive file          -> new tab, or PENDING while the id is a placeholder
     none    no destination        -> a plain unlinked card, which is correct for
                                      an item that has no file by design (D85)
   Only the `drive`-pending case gets the "not linked yet" note; an item with no
   destination declared is finished, not unfinished. */
const destination = d => {
  if (d.href)  return { href: d.href, external: isAbsoluteUrl(d.href) };
  if (d.url)   return { href: d.url, external: true };
  /* `preview` is the frameable twin of `href` for Drive files: the viewer
     overlay loads it because /view sends x-frame-options: SAMEORIGIN, while
     the new-tab escape keeps the normal /view page. Entries that already
     carry a /preview `url` have no drive id, so they fall back to href. */
  if (d.drive) return isUnset(d) ? { pending: true }
    : { href: docHref(d), preview: drivePreview(d.drive), external: true };
  return {};
};

/* The card is a disclosure now, not a link (D101): there is no whole-card
   overlay to click through, so the destination has to surface as an explicit
   action inside the opened body instead of a bare `href` on the card. Short
   and uniform on purpose (R1): one verb per destination type, not a restated
   sentence, so the same button reads right on every page it is dropped onto. */
const actionLabel = href => {
  if (href.startsWith('mailto:')) return 'Email';
  if (href.startsWith('tel:'))    return 'Call';
  return 'View';
};

/* Titles are HTML where the card renders them (Projects marks words with
   <strong>, Blogs with <em>), so any string that leaves as plain text has to
   lose the tags first: the viewer's title bar would otherwise print <strong>
   spelled out, and a tag sitting inside the search text breaks a phrase
   match at every marked word. */
const plain = s => s.replace(/<[^>]+>/g, '');

const cardFor = (d, variant, request, viewer) => {
  const dest = destination(d);
  const actions = [];
  if (!dest.pending && dest.href) {
    /* Viewer mode (opt-in per page): the destination opens in the page's
       overlay instead of a new tab — same verb, same URL, one click, and
       the reader never leaves the list behind. A RELATIVE href is a page of
       this site (../slides.html): a site page inside an overlay would be a
       page inside a page, so it stays a real same-tab link instead — every
       PPT in Projects routes to the deck page and nowhere else (2026-12-20). */
    if (viewer && isAbsoluteUrl(dest.preview || dest.href)) actions.push({ label: 'View', view: dest.preview || dest.href, title: plain(d.title) });
    else actions.push({ label: actionLabel(dest.href), href: dest.href, external: Boolean(dest.external) });
  }
  // Résumé is the one thing meant to be saved, so it gets a second route out.
  if (!dest.pending && docDownload(d)) {
    actions.push({ label: 'Download', href: docDownload(d), download: true });
  }
  // A card whose links were hidden on purpose (Batch 5) still owes the reader
  // a way in: a pre-filled request email, subject `Request: <title>`. Opt-in
  // per page, so Publications and friends keep their correct no-action state.
  // In viewer mode the request stays ALONGSIDE View: a preview answers "can I
  // see it", the email answers "I need a copy for verification".
  if (request && !dest.pending && (!dest.href || viewer)) {
    actions.push({ label: 'Request', href: requestHref(d.title) });
  }

  return Card.html({
    // Same fields as the blog cards (D81): one card design.
    title: d.title,
    desc: d.desc,
    eyebrow: d.eyebrow,
    // Optional icon tile — only callers that ship an icon name (the contact
    // routes do) get one; every other doc renders without, unchanged.
    icon: d.icon,
    // Pending APPENDS rather than replaces: an earlier version swapped the meta
    // line out entirely, which hid the credential id, page count and format —
    // the details that make an unlinked card still worth reading.
    meta: dest.pending ? `${d.meta} · file not linked yet` : d.meta,
    tags: d.tags ?? [],
    level: 3,
    actions,
    variant,
  });
};

/** Default searchable text for a document-shaped item. */
const cardFind = d => [plain(d.title), d.eyebrow, d.meta, d.desc, ...(d.tags ?? [])];

/* Group-pill grammar: "3 competitions", "1 competition". Regular plurals
   only; a noun that doesn't end in s ("people") passes through untouched. */
const counted = (n, noun) =>
  `${n} ${n === 1 && noun.endsWith('s') && !noun.endsWith('ss') ? noun.slice(0, -1) : noun}`;

/**
 * `render` and `find` are overridable so this can filter a grid of anything,
 * not only cards: Testimonials passes `Quote.html` and searches on the
 * referee's name (D85). The filtering, the count, the empty state and the
 * layout are identical whatever sits in the cells, which is the whole reason
 * this is one component instead of three (R1).
 *
 * @param {{id:string, docs:Array<object>, label?:string, noun?:string,
 *          variant?:string, request?:boolean, viewer?:boolean,
 *          render?:(d:object)=>string, find?:(d:object)=>Array<string>,
 *          placeholder?:string|null, gap?:string|null}} p
 *   `placeholder` and `gap` exist for the one caller whose grid is not the
 *   default shape, on the same precedent as `render`/`find` (which exist so
 *   Testimonials can filter quotes). Both default to null, so every other
 *   caller's output is byte-identical.
 */
export const DocFinder = {
  html({ id, docs = [], sections = [], label = 'Filter', noun = 'files',
         variant = 'flat compact', request = false, viewer = false, render,
         find = cardFind, placeholder = null, gap = null } = {}) {
    /* The row treatment (Batch 3b): full-width accordion rows collapsed by
       default, instead of a grid of boxed cards. Default stays 'flat compact'
       so every existing caller renders byte-identical unless it opts in. */
    const card = render || (d => cardFor(d, variant, request, viewer));
    const row = variant.includes('row') ? ' docfinder--rows' : '';
    /* `extra` carries the GROUP's own title and description into every card
       under it, so searching "finance" reaches the Finance group's cards even
       though no card body says finance. */
    const item = (d, extra = '') => `<div class="docfinder__item"
        data-find="${esc([...find(d), extra].filter(Boolean).join(' ').toLowerCase())}">
      ${card(d)}
    </div>`;
    /* `gap` is the only inline style this component ever emits, and only
       when asked. `.docfinder--rows` sets `--grid-gap: 0`, which is right
       for rows (their own hairline separates them) and wrong for a page of
       boxed cards, which need the space back without giving up the single
       column. */
    const grid = (list, extra = '') =>
      `<div class="docfinder__grid l-grid"${gap ? ` style="gap:${esc(gap)}"` : ''}>${list.map(d => item(d, extra)).join('')}</div>`;

    /* Two shapes, one search box. The original flat `docs` renders a single
       grid (byte-for-byte what every list page already gets). Passing themed
       `sections` instead renders a headed group per entry, which the sidebar
       picks up as one destination each and the runtime filter hides the moment
       every card under it drops out. Both share the same count and empty state. */
    const flat = !sections.length;
    const groups = flat ? [{ docs }] : sections;
    const total = groups.reduce((n, g) => n + g.docs.length, 0);
    if (!total) return '';

    /* Themed groups are COLLAPSIBLE bars, collapsed by default — the same
       <details>/<summary> contract Certifications builds by hand, so one
       component owns the pattern (R1) and the runtime filter (which opens a
       bar only while its cards match) works on both. The count rides the bar
       as a pill: "3 competitions", "1 competition" (regular plurals only;
       the odd noun like "people" is left alone). */
    const body = flat
      ? grid(docs)
      : sections.map(g => `
  <section class="docfinder__group">
    <details class="docfinder__groupdisc">
      <summary class="docfinder__grouphead">
        <h2 class="docfinder__grouptitle">${esc(g.title)}</h2>
        <span class="docfinder__groupmeta">${esc(counted(g.docs.length, noun))}</span>
      </summary>
      <div class="docfinder__groupbody">
        ${g.desc ? `<p class="docfinder__groupdesc">${esc(g.desc)}</p>` : ''}
        ${grid(g.docs, [g.title, g.desc].filter(Boolean).join(' '))}
      </div>
    </details>
  </section>`).join('');

    /* The hint counts what the reader is searching for, which is not always
       the number of cards: Skills renders 20 category cards with 79 skills
       behind them, and "Search 20 skills" would understate what a query can
       reach. Escaped whole, so the default still matches the old
       `Search ${total} ${esc(noun)}` byte for byte. */
    const ph = placeholder ?? `Search ${total} ${noun} (press /)`;

    return `<div class="docfinder${row}" data-finder="${esc(id)}">
  <div class="docfinder__search">
    <label class="u-visually-hidden" for="${esc(id)}-filter">${esc(label)}</label>
    ${/* The icon is what makes this read as a search field at a glance. Without
          it the control was a pale outline on a same-coloured page and people
          did not see it at all (D86). */''}
    <div class="docfinder__box">
      <span class="docfinder__icon" aria-hidden="true">${icon('search')}</span>
      <input class="docfinder__input" id="${esc(id)}-filter" type="search"
             placeholder="${esc(ph)}" autocomplete="off" spellcheck="false">
    </div>
    <p class="docfinder__count" role="status" aria-live="polite"></p>
  </div>
  ${body}
  <p class="docfinder__empty" hidden>Nothing matches that.</p>
</div>`;
  },
};

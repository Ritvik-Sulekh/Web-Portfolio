// components/navbar/sub/searchbar/searchbar.js
// The entire search engine. No index file, no library. PAGES is the index.

import { qs, qsa, on, esc } from '../../../../universal/dom.js';
import { queryHash } from '../../../../universal/deeplink.js';
import { PAGES, SECTIONS, href, asset } from '../../../../universal/pages.js';
import { logSearch } from '../../../../universal/analytics.js';

/** Ranked match: title exact > prefix > substring > tag > description. */
const score = (p, q) => {
  const t = p.title.toLowerCase();
  if (t === q)                          return 100;
  if (t.startsWith(q))                  return 80;
  if (t.includes(q))                    return 60;
  if (p.tags.some(x => x.includes(q)))  return 40;
  if (p.desc.toLowerCase().includes(q)) return 20;
  return 0;
};

/** Scores at or above this came from the page's own name. */
const BY_NAME = 60;

/* Content index (build/searchindex.js): every page's <main> text, so a word
   that lives only in a chip, a certificate name or blog prose still finds its
   page — not just titles/tags/descriptions. A plain script rather than
   fetch(): the site must work under file://, where fetch is blocked. Loaded
   once on first focus, so first-load stays at three requests; the smoke VM
   never loads it, and a blocked file degrades to title-only search. */
let IDX = null;
let idxReq = false;
/* Slugs whose match came from page CONTENT only, set by each search() call.
   render() reads it to append the `contains "…"` footnote — a title match
   never carries it. */
let CO = null;
const loadIdx = onReady => {
  if (IDX || idxReq) return;
  idxReq = true;
  try {
    const s = document.createElement('script');
    s.src = asset('search-index.js');
    s.onload = () => { IDX = window.__SEARCH_IDX || null; if (IDX) onReady(); };
    s.onerror = () => { idxReq = false; };
    document.head.appendChild(s);
  } catch { idxReq = false; }
};

export const search = q => {
  const needle = q.toLowerCase().trim();
  if (!needle) return PAGES;

  const hits = PAGES.map(p => [p, score(p, needle)]).filter(([, s]) => s > 0);

  // If ANY page matches by name, show only those. Tags are a fallback for when
  // nothing matches by name — "sql" should still find Skills — not a second
  // list stapled underneath. Without this, "exp" returned Experience AND Skills,
  // the latter on the strength of a hidden "expertise" keyword nobody typed. (D59)
  const named = hits.filter(([, s]) => s >= BY_NAME);
  const base = named.length ? named : hits;

  // Content hits run AFTER the ranked hits (score 1 sorts below description's
  // 20) and never displace them: unlike a hidden tag, the word the visitor
  // typed is visible on the page itself. Deduped, so a title match is never
  // stapled onto itself as a content match too.
  const seen = new Set(base.map(([p]) => p.slug));
  const content = IDX
    ? PAGES.filter(p => !seen.has(p.slug) && (IDX[p.slug] || '').includes(needle))
        .map(p => [p, 1])
    : [];
  CO = new Set(content.map(([p]) => p.slug));

  return [...base, ...content]
    .sort((a, b) => b[1] - a[1] || a[0].title.localeCompare(b[0].title))
    .map(([p]) => p);
};

/** Show full word always, no partial highlight. */
const highlight = (text) => esc(text);

/** Pinned above every category group so the panel always offers a way home. */
const HOME_ROW = `<a class="searchbar__home" href="${href('index')}">
        <svg width="1.25em" height="1.25em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>
        <span>Home</span></a>`;

export function mount(root = document) {
  const input  = qs('.searchbar__input', root);
  const overlay = qs('.searchbar__overlay', root);
  const modal  = qs('.searchbar__modal', root);
  const status = qs('#search-status', root);
  const panelInput = qs('.searchbar__panelinput', root);
  const panelResults = qs('.searchbar__modalresults', root);
  if (!input || !modal) return () => {};

  let results = [];
  let active = -1;
  const offs = [];

  const render = q => {
    const needle = q.toLowerCase().trim();
    results = needle ? search(q) : PAGES.filter(p => p.nav !== false);
    active = results.length ? 0 : -1;

    if (!results.length) {
      panelResults.innerHTML = HOME_ROW + `<p class="searchbar__empty">No page matches "${esc(q)}".</p>`;
    } else {
      let n = 0;
      panelResults.innerHTML = HOME_ROW + ['', ...SECTIONS].map(section => {
        const items = results.filter(p => p.section === section);
        if (!items.length) return '';
        const label = section
          ? `<p class="searchbar__grouplabel" id="grp-${section.toLowerCase()}">${section}</p>` : '';
        const opts = items.map(p => {
          // Content-only matches say WHY they matched; name/tag matches stay clean.
          const why = needle && CO && CO.has(p.slug)
            ? `<span class="searchbar__contains">contains "${esc(needle)}"</span>` : '';
          // A word that is literally ON this page rides along as a `#q=`
          // fragment, so the destination can land the reader on the match
          // instead of the top of the page (universal/deeplink.js).
          const deep = needle && IDX && (IDX[p.slug] || '').includes(needle);
          return `<li>
          <a class="searchbar__opt" id="sr-${n}" role="option"
             href="${href(p.slug)}${deep ? queryHash(needle) : ''}"
             aria-selected="${n++ === 0}">
            <svg class="searchbar__opt-icon" width="1.25em" height="1.25em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>
            ${highlight(p.title, q)}${why}</a></li>`;
        }).join('');
        return `<div class="searchbar__group">${label}<ul class="searchbar__list">${opts}</ul></div>`;
      }).join('');
    }

    status.textContent = needle
      ? `${results.length} page${results.length === 1 ? '' : 's'} found`
      : `${results.length} pages`;
    input.setAttribute('aria-activedescendant', active >= 0 ? `sr-${active}` : '');
  };

  /* Opens on click/focus. Shows all pages grouped by category when empty.
     Kick off the content index here: when it lands (first focus only), the
     current query re-renders so results typed before the index arrived pick
     up their content hits instead of staying blank. */
  const open = () => {
    loadIdx(() => render(input.value));
    render(input.value);
    overlay.hidden = false;
    modal.hidden = false;
    requestAnimationFrame(() => overlay.classList.add('is-visible'));
    input.setAttribute('aria-expanded', 'true');
    panelInput?.focus();
  };

  const close = () => {
    overlay.classList.remove('is-visible');
    overlay.hidden = true;
    modal.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    input.removeAttribute('aria-activedescendant');
  };

  const opts = () => qsa('.searchbar__opt', modal);

  /* One highlight, shared by pointer and keyboard. Hovering MOVES the
     selection rather than painting a second row, so what is highlighted is
     always what Enter will open. */
  const setActive = (i, scroll = false) => {
    const list = opts();
    if (!list.length) return;
    list[active]?.setAttribute('aria-selected', 'false');
    active = (i + list.length) % list.length;
    const el = list[active];
    el.setAttribute('aria-selected', 'true');
    if (scroll) el.scrollIntoView({ block: 'nearest' });
    input.setAttribute('aria-activedescendant', el.id);
  };

  const move = delta => setActive(active + delta, true);

  offs.push(on(input, 'focus', () => { open(); }));

  // Log the SETTLED query, not every keystroke: wait for a pause in typing so
  // "c", "ca", "cas", "case" becomes one row instead of four.
  let settleTimer;
  const scheduleLog = () => {
    clearTimeout(settleTimer);
    const q = input.value;
    settleTimer = setTimeout(() => logSearch(q, results.length), 900);
  };

  offs.push(on(input, 'input', () => { open(); scheduleLog(); }));

  /* Panel input syncs with main input. */
  if (panelInput) {
    offs.push(on(panelInput, 'input', () => {
      input.value = panelInput.value;
      open();
    }));
    offs.push(on(panelInput, 'keydown', e => {
      if (e.key === 'Escape') { input.value = ''; panelInput.value = ''; close(); input.blur(); }
    }));
  }

  // Pointer moves the selection. Guarded so it only fires when the row under
  // the cursor actually changes, not on every pixel of movement.
  offs.push(on(modal, 'pointermove', e => {
    const opt = e.target.closest?.('.searchbar__opt');
    if (!opt || opt.getAttribute('aria-selected') === 'true') return;
    setActive(opts().indexOf(opt));
  }));

  // A click on a result is the strongest signal there is. It says which page
  // the query was actually looking for, so log it instead of the timed row.
  offs.push(on(modal, 'click', e => {
    // Home navigates away; drop the modal first so nothing lingers if the
    // link points at the page already open.
    if (e.target.closest('.searchbar__home')) { close(); return; }
    const opt = e.target.closest('.searchbar__opt');
    if (!opt) return;
    clearTimeout(settleTimer);
    const slug = (opt.getAttribute('href') || '').split('/').pop()
      .split('#')[0].replace('.html', '');
    logSearch(input.value, results.length, slug);
  }));

  offs.push(on(input, 'keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
    else if (e.key === 'Enter' && active >= 0) {
      e.preventDefault();
      modal.querySelectorAll('.searchbar__opt')[active]?.click();
    } else if (e.key === 'Escape') {
      if (input.value) { input.value = ''; close(); } else { close(); input.blur(); }
    }
  }));

  /* Click on overlay (outside modal) closes. */
  offs.push(on(overlay, 'click', () => close()));

  /* The X returns to the current page: dismiss the modal and reset the query
     so reopening starts fresh. It never navigates. */
  const closeBtn = qs('.searchbar__close', root);
  if (closeBtn) offs.push(on(closeBtn, 'click', () => {
    input.value = '';
    if (panelInput) panelInput.value = '';
    close();
    input.blur();
  }));

  offs.push(on(document, 'pointerdown', e => {
    if (!e.target.closest('.searchbar') && !e.target.closest('.searchbar__modal')) close();
  }));

  /* The page's OWN filter box, if it renders one (DocFinder pages:
     Certifications, Projects, Résumé, Blogs, Publications). Null everywhere
     else, so this check costs one querySelector on a keypress. */
  const pageFilter = () => {
    const f = document.querySelector('.docfinder__input');
    return f && f.getClientRects().length ? f : null;
  };

  // Global shortcuts: "/" and Ctrl/Cmd+K
  //
  // "/" belongs to the page when the page has a filter box of its own (Batch 5):
  // without this guard both handlers ran on the same keypress and this one,
  // wired last, stole the focus back from the page filter. Cmd/Ctrl+K always
  // opens the header search, filter or no filter.
  offs.push(on(document, 'keydown', e => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
    const slash = e.key === '/' && !typing && !pageFilter();
    if (slash || (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey))) {
      e.preventDefault();
      input.focus();
      input.select();
    }
  }));

  return () => { offs.forEach(o => o()); };
}

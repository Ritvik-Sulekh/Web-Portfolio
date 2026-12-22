(function () {
'use strict';
var __defs = {
'm22': function (__exp) {
const { mount: mountNavbar } = __req('m0');
const { mount: mountButton } = __req('m1');
const { mount: mountTabList } = __req('m2');
const { mount: mountDocFinder } = __req('m3');
const { mount: mountGlobe } = __req('m4');
const { mount: mountTenure } = __req('m5');
const { mount: mountPeekabooMaid } = __req('m6');
const { mountPanel } = __req('m7');
const { mount: mountViewer } = __req('m8');
const { readQuery, locate } = __req('m9');
const unmounts = [
  mountNavbar(),
  mountButton(),
  mountTabList(),
  mountDocFinder(),
  mountGlobe(),
  mountTenure(),
  mountPeekabooMaid(),
  mountPanel(),
  mountViewer(),
];
const deepTerm = readQuery();
if (deepTerm && !document.querySelector('.docfinder')) locate(deepTerm);
const seen = new Set();
addEventListener('pointerover', e => {
  const a = e.target.closest?.('a[href$=".html"], a[href="/"]');
  if (!a || a.origin !== location.origin || seen.has(a.href)) return;
  seen.add(a.href);
  const link = document.createElement('link');
  link.rel = 'prefetch';
  link.href = a.href;
  document.head.append(link);
}, { passive: true });
addEventListener('contextmenu', e => e.preventDefault());
addEventListener('dragstart', e => { if (e.target.closest?.('img')) e.preventDefault(); });
addEventListener('pagehide', () => unmounts.forEach(u => u?.()));
},
'm0': function (__exp) {
const { qs, on } = __req('m10');
const { icon } = __req('m11');
const { mount: mountNavLinks } = __req('m12');
const { mount: mountSearchBar } = __req('m13');
const { mount: mountThemeToggle } = __req('m14');
const { mount: mountNavClock } = __req('m15');
function mount(root = document) {
  const nav = qs('.navbar', root);
  if (!nav) return () => {};
  const toggle = qs('.navbar__toggle', nav);
  const offs = [];
  const main = qs('main');
  const onScroll = () => {
    if (Math.max(main?.scrollTop ?? 0, window.scrollY) > 8) nav.setAttribute('data-scrolled', '');
    else nav.removeAttribute('data-scrolled');
  };
  onScroll();
  for (const scroller of [main, window]) {
    if (scroller) offs.push(on(scroller, 'scroll', onScroll, { passive: true }));
  }
  const setOpen = open => {
    nav.toggleAttribute('data-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.innerHTML = icon(open ? 'close' : 'menu');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
  };
  offs.push(on(toggle, 'click', () => setOpen(!nav.hasAttribute('data-open'))));
  offs.push(on(document, 'keydown', e => {
    if (e.key === 'Escape' && nav.hasAttribute('data-open')) { setOpen(false); toggle.focus(); }
  }));
  offs.push(on(nav, 'click', e => {
    if (e.target.closest('.navbar__nav a')) setOpen(false);
  }));
  offs.push(on(matchMedia('(min-width: 56.0625rem)'), 'change', e => {
    if (e.matches) setOpen(false);
  }));
  const subs = [mountNavLinks(nav), mountSearchBar(nav), mountThemeToggle(nav), mountNavClock(nav)];
  return () => { offs.forEach(o => o()); subs.forEach(u => u?.()); };
}
__exp(['mount', mount]);
},
'm10': function (__exp) {
const esc = s => String(s ?? '').replace(/[&<>"']/g, c =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const RAW = Symbol('raw');
const raw = str => ({ [RAW]: String(str) });
const html = (strings, ...values) =>
  strings.reduce((out, str, i) => {
    if (i === 0) return str;
    const v = values[i - 1];
    const piece = v == null ? ''
      : Array.isArray(v) ? v.map(x => (x && x[RAW]) ?? esc(x)).join('')
      : (v && v[RAW]) ?? esc(v);
    return out + piece + str;
  }, '');
const qs  = (sel, root = document) => root.querySelector(sel);
const qsa = (sel, root = document) => [...root.querySelectorAll(sel)];
const on = (el, type, fn, opts) => {
  if (!el) return () => {};
  el.addEventListener(type, fn, opts);
  return () => el.removeEventListener(type, fn, opts);
};
const mountIf = (sel, mount) => {
  const el = qs(sel);
  return el ? mount(el) : undefined;
};
__exp(['esc', esc], ['raw', raw], ['html', html], ['qs', qs], ['qsa', qsa], ['on', on], ['mountIf', mountIf]);
},
'm11': function (__exp) {
const STROKE = {
  search:  '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/>',
  sun:     '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/>',
  moon:    '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  arrow:   '<path d="M5 12h14M13 6l6 6-6 6"/>',
  mail:    '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 6 10-6"/>',
  download:'<path d="M12 3v12M7 11l5 5 5-5M5 21h14"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>',
  close:   '<path d="M6 6l12 12M18 6L6 18"/>',
  menu:    '<path d="M3 6h18M3 12h18M3 18h18"/>',
  pin:     '<path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  spark:   '<path d="M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4z"/>',
};
const FILL = {
  linkedin:'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.4c0-1.29-.02-2.95-1.8-2.95-1.8 0-2.08 1.4-2.08 2.85V21H9z',
};
const EXTRA = {};
const extendIcons = map => Object.assign(EXTRA, map);
function icon(name, o = {}) {
  const { size = '1em', cls = '', label } = o;
  const a11y = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"';
  const common = `width="${size}" height="${size}" viewBox="0 0 24 24" class="icon ${cls}" ${a11y}`;
  if (FILL[name]) return `<svg ${common} fill="currentColor"><path d="${FILL[name]}"/></svg>`;
  const body = STROKE[name] || EXTRA[name];
  if (!body) throw new Error(`icon: unknown "${name}"`);
  return `<svg ${common} fill="none" stroke="currentColor" stroke-width="1.75" ` +
         `stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
}
const ICON_NAMES = [...Object.keys(STROKE), ...Object.keys(FILL)];
__exp(['extendIcons', extendIcons], ['icon', icon], ['ICON_NAMES', ICON_NAMES]);
},
'm12': function (__exp) {
const { qsa, on } = __req('m10');
function mount(root = document) {
  const groups = qsa('.navlinks__group', root);
  const offs = [];
  const close = g => {
    g.removeAttribute('data-open');
    g.querySelector('.navlinks__trigger')?.setAttribute('aria-expanded', 'false');
  };
  const closeAll = except => groups.forEach(g => g !== except && close(g));
  groups.forEach(group => {
    const trigger = group.querySelector('.navlinks__trigger');
    const items = () => qsa('.navlinks__item', group);
    offs.push(on(trigger, 'click', () => {
      const open = !group.hasAttribute('data-open');
      closeAll(group);
      group.toggleAttribute('data-open', open);
      trigger.setAttribute('aria-expanded', String(open));
    }));
    offs.push(on(group, 'pointerenter', () => trigger.setAttribute('aria-expanded', 'true')));
    offs.push(on(group, 'pointerleave', () => { if (!group.hasAttribute('data-open')) close(group); }));
    offs.push(on(group, 'focusin',  () => trigger.setAttribute('aria-expanded', 'true')));
    offs.push(on(group, 'focusout', e => {
      if (!group.contains(e.relatedTarget)) close(group);
    }));
    offs.push(on(group, 'keydown', e => {
      const list = items();
      const i = list.indexOf(document.activeElement);
      if (e.key === 'Escape') { close(group); trigger.focus(); return; }
      if (e.key === 'ArrowDown') { e.preventDefault(); (list[i + 1] ?? list[0])?.focus(); }
      if (e.key === 'ArrowUp')   { e.preventDefault(); (list[i - 1] ?? list.at(-1))?.focus(); }
      if (e.key === 'Home')      { e.preventDefault(); list[0]?.focus(); }
      if (e.key === 'End')       { e.preventDefault(); list.at(-1)?.focus(); }
    }));
  });
  offs.push(on(document, 'pointerdown', e => {
    if (!e.target.closest('.navlinks__group')) closeAll();
  }));
  return () => offs.forEach(o => o());
}
__exp(['mount', mount]);
},
'm13': function (__exp) {
const { qs, qsa, on, esc } = __req('m10');
const { queryHash } = __req('m9');
const { PAGES, SECTIONS, href, asset } = __req('m16');
const { logSearch } = __req('m17');
const score = (p, q) => {
  const t = p.title.toLowerCase();
  if (t === q)                          return 100;
  if (t.startsWith(q))                  return 80;
  if (t.includes(q))                    return 60;
  if (p.tags.some(x => x.includes(q)))  return 40;
  if (p.desc.toLowerCase().includes(q)) return 20;
  return 0;
};
const BY_NAME = 60;
let IDX = null;
let idxReq = false;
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
const search = q => {
  const needle = q.toLowerCase().trim();
  if (!needle) return PAGES;
  const hits = PAGES.map(p => [p, score(p, needle)]).filter(([, s]) => s > 0);
  const named = hits.filter(([, s]) => s >= BY_NAME);
  const base = named.length ? named : hits;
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
const highlight = (text) => esc(text);
const HOME_ROW = `<a class="searchbar__home" href="${href('index')}">
        <svg width="1.25em" height="1.25em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>
        <span>Home</span></a>`;
function mount(root = document) {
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
          const why = needle && CO && CO.has(p.slug)
            ? `<span class="searchbar__contains">contains "${esc(needle)}"</span>` : '';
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
  let settleTimer;
  const scheduleLog = () => {
    clearTimeout(settleTimer);
    const q = input.value;
    settleTimer = setTimeout(() => logSearch(q, results.length), 900);
  };
  offs.push(on(input, 'input', () => { open(); scheduleLog(); }));
  if (panelInput) {
    offs.push(on(panelInput, 'input', () => {
      input.value = panelInput.value;
      open();
    }));
    offs.push(on(panelInput, 'keydown', e => {
      if (e.key === 'Escape') { input.value = ''; panelInput.value = ''; close(); input.blur(); }
    }));
  }
  offs.push(on(modal, 'pointermove', e => {
    const opt = e.target.closest?.('.searchbar__opt');
    if (!opt || opt.getAttribute('aria-selected') === 'true') return;
    setActive(opts().indexOf(opt));
  }));
  offs.push(on(modal, 'click', e => {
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
  offs.push(on(overlay, 'click', () => close()));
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
  const pageFilter = () => {
    const f = document.querySelector('.docfinder__input');
    return f && f.getClientRects().length ? f : null;
  };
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
__exp(['search', search], ['mount', mount]);
},
'm9': function (__exp) {
const readQuery = () => {
  const h = location.hash || '';
  if (!h.startsWith('#q=')) return '';
  try {
    return decodeURIComponent(h.slice(3)).trim().toLowerCase();
  } catch {
    return '';
  }
};
const queryHash = term => {
  const t = String(term ?? '').trim();
  return t ? `#q=${encodeURIComponent(t)}` : '';
};
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const flash = el => {
  if (!el) return;
  el.scrollIntoView({ block: 'center', behavior: calm() ? 'auto' : 'smooth' });
  el.classList.add('u-flash');
  setTimeout(() => el.classList.remove('u-flash'), 4000);
};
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
const locate = term => {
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
    flash(el.closest('.card, .docfinder__item, article') || el);
    return true;
  }
  return false;
};
__exp(['readQuery', readQuery], ['queryHash', queryHash], ['flash', flash], ['locate', locate]);
},
'm16': function (__exp) {
const EMAIL = 'ritvik.sulekh@outlook.com';
const PLACEHOLDER_ORIGIN = 'https://ritviksulekh.github.io';
const SITE = {
  name:    'Ritvik Sulekh',
  role:    'AI Business Analyst & Strategist',
  tagline: 'Early-career analyst. I measure before I recommend, even when the project is small.',
  ctaText: 'Looking for a first full-time business analyst role.',
  showEmoji: false,
  email:   EMAIL,
  origin:  PLACEHOLDER_ORIGIN,   // replace with the real Pages URL before publishing
  base:    '',                 // set to '/repo-name' if hosted on a GitHub project page
  location:'Ahmedabad, India · Remote or Onsite',
  ogImage: 'assets/og.png',
  photo: 'profile.jpg',
  searchLog: '',
  searchLogToken: '',
  contactForm: '',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ritviks555/',         icon: 'linkedin' },
    { label: 'Email',    href: `mailto:${EMAIL}`,            icon: 'mail'     },
  ],
};
const PAGES = [
  { slug: 'index', title: 'Home', section: '', nav: false, emoji: '🏠',
    desc: 'Early-career business analyst. 10+ months in, and every claim here has a number behind it.',
    tags: ['home', 'start', 'overview', 'landing'] },
  { slug: 'resume', title: 'My Résumé', section: 'Profile', emoji: '📄',
    desc: 'One page, print optimised, save as PDF. Contact details at the top.',
    tags: ['cv', 'resume', 'download', 'pdf', 'print', 'contact', 'email', 'hire'] },
  { slug: 'education', title: 'Education', section: 'Profile', emoji: '🎓',
    desc: 'BBA in business administration, specialising in operations and analytics.',
    tags: ['degree', 'university', 'bba', 'college', 'academics', 'capstone'] },
  { slug: 'certifications', title: 'Certifications', section: 'Profile', emoji: '📜',
    desc: 'ECBA and four others, each with a credential ID you can verify.',
    tags: ['certificate', 'ecba', 'iiba', 'training', 'credential', 'course'] },
  { slug: 'pors', title: 'Positions of Responsibility', section: 'Profile', emoji: '🎖️',
    desc: 'Four roles where I was accountable for something other people depended on.',
    tags: ['por', 'leadership', 'committee', 'representative', 'volunteer', 'club'] },
  { slug: 'skills', title: 'Skills', section: 'Profile', emoji: '🛠️',
    desc: '79 skills across 20 categories, from generative AI to design.',
    tags: ['skills', 'tools', 'software', 'analytics', 'programming', 'design', 'marketing'] },
  { slug: 'work-experience', title: 'Work Experience', section: 'Experience', emoji: '💼',
    desc: '10+ months and counting as a business analyst. Current, continuing role.',
    tags: ['job', 'current role', 'analyst', 'full time', 'employment', 'career'] },
  { slug: 'internship', title: 'Internships', section: 'Experience', emoji: '🌱',
    desc: 'Ten weeks in operations before final year. Where the analyst work started.',
    tags: ['intern', 'summer', 'trainee', 'placement', 'operations'] },
  { slug: 'freelance', title: 'Freelance', section: 'Experience', emoji: '🧾',
    desc: 'Three paid engagements alongside study, mostly data cleanup and reporting.',
    tags: ['freelance', 'contract', 'client', 'consulting', 'side work', 'paid'] },
  { slug: 'projects', title: 'Projects', section: 'Work', emoji: '📁',
    desc: 'Eight projects with the method and the numbers, not just the screenshots.',
    tags: ['portfolio', 'work', 'projects', 'showcase', 'analysis', 'dashboard'] },
  { slug: 'case-competitions', title: 'Case Competitions', section: 'Work', emoji: '🏆',
    desc: 'Five competitions, two finals, one win. Including the ones I lost.',
    tags: ['competition', 'case comp', 'contest', 'finalist', 'team', 'pitch'] },
  { slug: 'publications', title: 'Publications', section: 'Work', emoji: '📰',
    desc: 'Two published pieces and a conference poster, all peer reviewed.',
    tags: ['published', 'paper', 'journal', 'research', 'poster', 'conference'] },
  { slug: 'blogs', title: 'Blogs', section: 'Signal', emoji: '✍️',
    desc: 'Posts about milestones, learning, and the moments that shaped my journey.',
    tags: ['blog', 'articles', 'essays', 'posts', 'writing', 'learning'] },
  { slug: 'blog-1', title: 'How I Was Part of a Guinness World Record', section: 'Signal', nav: false, emoji: '🏆',
    desc: 'The story behind the record attempt at Harley\'s Fine Baking, what it took to get there, and what I learned.',
    tags: ['blog', 'guinness', 'world record', 'program management', 'harley'] },
  { slug: 'blog-2', title: 'A Chapter Complete: MBA from IIM Udaipur', section: 'Signal', nav: false, emoji: '🎓',
    desc: 'Reflecting on two transformative years of learning, friendship, and growth at IIM Udaipur.',
    tags: ['blog', 'graduation', 'iim', 'mba', 'iim udaipur'] },
  { slug: 'blog-3', title: 'My Journey from CAT to IIM Udaipur', section: 'Signal', nav: false, emoji: '📊',
    desc: 'Step by step, from 229,969 registered candidates to one seat at IIM Udaipur.',
    tags: ['blog', 'cat', 'iim', 'journey', 'admission'] },
  { slug: 'testimonials', title: 'Testimonials', section: 'Signal', emoji: '⭐',
    desc: 'Four people who supervised the work, all contactable.',
    tags: ['references', 'quotes', 'recommendations', 'reviews', 'referee'] },
  { slug: 'lets-connect', title: 'Let’s Connect', section: 'Contact', emoji: '📬',
    desc: 'Email and LinkedIn, plus what I am currently open to.',
    tags: ['contact', 'email', 'linkedin', 'hire', 'reach out',
           'get in touch', 'connect', 'message'] },
];
const pageIcon = (p, force = false) =>
  ((force || SITE.showEmoji) ? (p.emoji ?? '') : '');
const bySlug   = Object.fromEntries(PAGES.map(p => [p.slug, p]));
const SECTIONS = [...new Set(PAGES.map(p => p.section).filter(Boolean))];
const navPages = PAGES.filter(p => p.nav !== false);
let BUILD_ROOT = '.';
const setRoot = rel => { BUILD_ROOT = rel; };
const root = () => (typeof document !== 'undefined'
  ? (document.documentElement.dataset.root || '.')
  : BUILD_ROOT);
const href  = slug => slug === 'index'
  ? `${root()}/index.html`
  : `${root()}/pages/${slug}.html`;
const asset = path => `${root()}/assets/${path}`;
const requestHref = item =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(`Request: ${item}`)}` +
  `&body=${encodeURIComponent(`Hi ${SITE.name},
I found your portfolio and would like access to:
"${item}"
Could you share the file or verification link with me?
Thanks,
`)}`;
__exp(['PLACEHOLDER_ORIGIN', PLACEHOLDER_ORIGIN], ['SITE', SITE], ['PAGES', PAGES], ['pageIcon', pageIcon], ['bySlug', bySlug], ['SECTIONS', SECTIONS], ['navPages', navPages], ['setRoot', setRoot], ['href', href], ['asset', asset], ['requestHref', requestHref]);
},
'm17': function (__exp) {
const { SITE } = __req('m16');
const optedOut = () =>
  navigator.doNotTrack === '1' ||
  navigator.globalPrivacyControl === true ||
  window.doNotTrack === '1';
const envelope = payload => JSON.stringify({
  ...payload,
  token: SITE.searchLogToken || '',
  at: new Date().toISOString(),
  page: location.pathname.split('/').pop() || 'index.html',
});
const send = payload => {
  const url = SITE.searchLog;
  if (!url || optedOut()) return;
  const body = envelope({ type: 'search', ...payload });
  try {
    if (navigator.sendBeacon) {
      navigator.sendBeacon(url, new Blob([body], { type: 'text/plain;charset=UTF-8' }));
      return;
    }
    fetch(url, { method: 'POST', mode: 'no-cors', keepalive: true, body });
  } catch { /* never let logging break the page */ }
};
const logSearch = (query, results, selected) => {
  const q = String(query || '').trim().slice(0, 120);
  if (q.length < 2) return;
  send({ query: q, results, selected: selected || '' });
};
const submitContact = async fields => {
  const url = SITE.contactForm || SITE.searchLog;
  if (!url) return false;
  try {
    await fetch(url, {
      method: 'POST',
      mode: 'no-cors',
      keepalive: true,
      body: envelope({ type: 'contact', ...fields }),
    });
    return true;
  } catch {
    return false;
  }
};
__exp(['logSearch', logSearch], ['submitContact', submitContact]);
},
'm14': function (__exp) {
const { qs, on } = __req('m10');
const { toggleTheme, getEffective, watchSystem } = __req('m18');
function mount(root = document) {
  const btn = qs('.themetoggle', root);
  if (!btn) return () => {};
  const sync = () => {
    const dark = getEffective() === 'dark';
    btn.setAttribute('aria-pressed', String(dark));
    btn.title = dark ? 'Switch to light theme' : 'Switch to dark theme';
  };
  sync();
  watchSystem();
  const offs = [
    on(btn, 'click', () => {
      if (document.startViewTransition) document.startViewTransition(toggleTheme);
      else toggleTheme();
    }),
    on(window, 'themechange', sync),
  ];
  return () => offs.forEach(o => o());
}
__exp(['mount', mount]);
},
'm18': function (__exp) {
const KEY = 'theme';
const root = document.documentElement;
const store = {
  get() { try { return localStorage.getItem(KEY); } catch { return null; } },
  set(v) {
    try { v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY); }
    catch { /* private mode, blocked site data — ignore */ }
  },
};
const getPreference = () => store.get();
const getEffective = () =>
  store.get() ??
  (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
function setTheme(next) {
  if (next) { root.dataset.theme = next; store.set(next); }
  else      { delete root.dataset.theme; store.set(null); }
  dispatchEvent(new CustomEvent('themechange', { detail: { theme: getEffective() } }));
}
const toggleTheme = () =>
  setTheme(getEffective() === 'dark' ? 'light' : 'dark');
function watchSystem() {
  return matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (!store.get()) {
      dispatchEvent(new CustomEvent('themechange', { detail: { theme: getEffective() } }));
    }
  });
}
__exp(['getPreference', getPreference], ['getEffective', getEffective], ['setTheme', setTheme], ['toggleTheme', toggleTheme], ['watchSystem', watchSystem]);
},
'm15': function (__exp) {
const { qs } = __req('m10');
const { mount: mountCal } = __req('m19');
const FMT = { weekday: 'short', day: 'numeric', month: 'short',
              hour: '2-digit', minute: '2-digit' };
function mount(root = document) {
  const el = qs('.navclock__now', root);
  if (!el) return () => {};
  const offCal = mountCal(root);
  let timer;
  const tick = () => {
    const now = new Date();
    el.textContent = now.toLocaleString(undefined, FMT);
    el.dateTime = now.toISOString();
    timer = setTimeout(tick, 60000 - (now.getSeconds() * 1000 + now.getMilliseconds()));
  };
  tick();
  return () => { clearTimeout(timer); offCal(); };
}
__exp(['mount', mount]);
},
'm19': function (__exp) {
const { qs, on } = __req('m10');
const { mount: mountDial } = __req('m20');
const MONTH = new Intl.DateTimeFormat(undefined, { month: 'long', year: 'numeric' });
const DOW = new Intl.DateTimeFormat(undefined, { weekday: 'narrow' });
function mount(root = document) {
  const el = qs('.navcal', root);
  if (!el) return () => {};
  const label = qs('.navcal__month', el);
  const grid = qs('.navcal__grid', el);
  qs('.navcal__dow', el).innerHTML =
    Array.from({ length: 7 }, (_, i) => `<span>${DOW.format(new Date(2024, 0, 1 + i))}</span>`).join('');
  let cursor = new Date();
  const draw = () => {
    const y = cursor.getFullYear();
    const m = cursor.getMonth();
    const lead = (new Date(y, m, 1).getDay() + 6) % 7;   // Monday-first offset
    const days = new Date(y, m + 1, 0).getDate();
    const now = new Date();
    const thisMonth = now.getFullYear() === y && now.getMonth() === m;
    label.textContent = MONTH.format(cursor);
    grid.innerHTML =
      '<span></span>'.repeat(lead) +
      Array.from({ length: days }, (_, i) => {
        const d = i + 1;
        const today = thisMonth && now.getDate() === d;
        return `<span${today ? ' class="navcal__today"' : ''}>${d}</span>`;
      }).join('');
  };
  const step = n => { cursor = new Date(cursor.getFullYear(), cursor.getMonth() + n, 1); draw(); };
  const offs = [
    on(el, 'click', e => {
      const b = e.target.closest('.navcal__nav');
      if (b) step(Number(b.dataset.step));
    }),
    on(el, 'wheel', e => { e.preventDefault(); step(e.deltaY > 0 ? 1 : -1); }, { passive: false }),
    on(el.parentElement, 'pointerleave', () => { cursor = new Date(); draw(); }),
  ];
  const offDial = mountDial(root);
  draw();
  return () => { offs.forEach(o => o()); offDial(); };
}
__exp(['mount', mount]);
},
'm20': function (__exp) {
const { qs, on } = __req('m10');
function mount(root = document) {
  const dial = qs('.navdial', root);
  if (!dial) return () => {};
  const host = dial.closest?.('.navclock') ?? qs('.navclock', root);
  const hour = qs('.navdial__hour', dial);
  const min  = qs('.navdial__min', dial);
  const sec  = qs('.navdial__sec', dial);
  if (!host || !hour || !min || !sec) return () => {};
  let timer = null;
  const point = (el, deg) => el.setAttribute('transform', `rotate(${deg.toFixed(2)} 50 50)`);
  const draw = () => {
    const n = new Date();
    const s = n.getSeconds(), m = n.getMinutes(), h = n.getHours();
    point(sec, s * 6);
    point(min, m * 6 + s * 0.1);
    point(hour, (h % 12) * 30 + m * 0.5);
  };
  const tick = () => {
    draw();
    timer = setTimeout(tick, 1000 - new Date().getMilliseconds());
  };
  const start = () => { if (timer === null) tick(); };
  const stop = () => { clearTimeout(timer); timer = null; };
  const offs = [
    on(host, 'pointerenter', start),
    on(host, 'pointerleave', stop),
    on(host, 'focusin', start),
    on(host, 'focusout', stop),
  ];
  draw();   // correct before the first open, not stuck at 12:00
  return () => { stop(); offs.forEach(o => o()); };
}
__exp(['mount', mount]);
},
'm1': function (__exp) {
const { qsa, on } = __req('m10');
function mount(root = document) {
  const offs = qsa('.btn[data-copy]', root).map(btn =>
    on(btn, 'click', async () => {
      const text = btn.dataset.copy;
      const span = btn.querySelector('span');
      const original = span.textContent;
      try {
        await navigator.clipboard.writeText(text);
        span.textContent = 'Copied';
      } catch {
        span.textContent = text;         // clipboard blocked — reveal it instead
      }
      btn.classList.add('btn__copied');
      setTimeout(() => {
        span.textContent = original;
        btn.classList.remove('btn__copied');
      }, 1600);
    })
  );
  return () => offs.forEach(off => off());
}
__exp(['mount', mount]);
},
'm2': function (__exp) {
const { qsa, on } = __req('m10');
function mount(root = document) {
  const offs = [];
  qsa('.tablist', root).forEach(list => {
    const tabs = qsa('[role="tab"]', list);
    if (!tabs.length) return;
    const select = tab => {
      tabs.forEach(t => {
        const on_ = t === tab;
        t.setAttribute('aria-selected', String(on_));
        t.tabIndex = on_ ? 0 : -1;
        const panel = list.querySelector(`#${t.getAttribute('aria-controls')}`);
        if (panel) panel.hidden = !on_;
      });
    };
    tabs.forEach(tab => {
      offs.push(on(tab, 'click', () => select(tab)));
      offs.push(on(tab, 'keydown', e => {
        const i = tabs.indexOf(tab);
        const next =
          e.key === 'ArrowRight' ? tabs[(i + 1) % tabs.length] :
          e.key === 'ArrowLeft'  ? tabs[(i - 1 + tabs.length) % tabs.length] :
          e.key === 'Home'       ? tabs[0] :
          e.key === 'End'        ? tabs.at(-1) : null;
        if (!next) return;
        e.preventDefault();
        select(next);
        next.focus();
      }));
    });
  });
  return () => offs.forEach(o => o());
}
__exp(['mount', mount]);
},
'm3': function (__exp) {
const { qsa, on } = __req('m10');
const { readQuery, locate, flash } = __req('m9');
function mount(root = document) {
  const finders = qsa('.docfinder', root);
  if (!finders.length) return () => {};
  const offs = [];
  for (const finder of finders) {
    const input = finder.querySelector('.docfinder__input');
    const empty = finder.querySelector('.docfinder__empty');
    const count = finder.querySelector('.docfinder__count');
    if (!input) continue;
    const items = qsa('.docfinder__item', finder);
    const groups = qsa('.docfinder__group', finder);
    const total = items.length;
    const groupDisc = g => g.querySelector(':scope > details');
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
        const disc = item.querySelector('details');
        if (disc) disc.open = q ? hit : false;
      }
      for (const group of groups) {
        const visible = group.querySelector('.docfinder__item:not([hidden])');
        group.hidden = !visible;
        const disc = groupDisc(group);
        if (disc) disc.open = q ? Boolean(visible) : group.dataset.userOpen === 'true';
      }
      if (empty) empty.hidden = shown > 0;
      if (count) count.textContent = q ? `${shown} of ${total}` : `${total} entries`;
      return shown;
    };
    offs.push(on(input, 'input', apply));
    offs.push(on(input, 'search', apply));
    apply();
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
__exp(['mount', mount]);
},
'm4': function (__exp) {
const { qsa, on } = __req('m10');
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
function rgbOf(swatch, probe, name) {
  probe.style.color = `var(${name})`;
  swatch.fillStyle = getComputedStyle(probe).color;
  swatch.fillRect(0, 0, 1, 1);
  return swatch.getImageData(0, 0, 1, 1).data.slice(0, 3).join(',');
}
function startGlobe(canvas) {
  const ctx = canvas.getContext('2d');
  const tip = document.getElementById(canvas.id + '-tip');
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
      if (!still) {
        const t = (pulse + i * 0.4) % 1;
        ctx.beginPath(); ctx.arc(px, py, 2.5 + t * 8, 0, TAU);
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = `rgba(${halo},${(1 - t) * .5 * a})`;
        ctx.stroke();
      }
      const g = ctx.createRadialGradient(px, py, 0, px, py, 5.5);
      g.addColorStop(0, `rgba(${halo},${.7 * a})`);
      g.addColorStop(1, `rgba(${halo},0)`);
      ctx.beginPath(); ctx.arc(px, py, 5.5, 0, TAU);
      ctx.fillStyle = g; ctx.fill();
      ctx.beginPath(); ctx.arc(px, py, 2.4, 0, TAU);
      ctx.fillStyle = `rgba(${marker},${.95 * a})`; ctx.fill();
    });
  }
  readColors(); draw();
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
function mount(root = document) {
  const offs = qsa('.globe__canvas', root).map(startGlobe);
  return () => offs.forEach(off => off && off());
}
__exp(['mount', mount]);
},
'm5': function (__exp) {
const { qsa } = __req('m10');
const { totalMonths, formatMonths } = __req('m21');
function mount(root = document) {
  const blocks = qsa('.tenure[data-tenure]', root);
  if (!blocks.length) return () => {};
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  for (const block of blocks) {
    const out = block.querySelector('[data-tenure-value]');
    if (!out) continue;
    let spans;
    try { spans = JSON.parse(block.dataset.tenure); } catch { continue; }
    const target = totalMonths(spans);           // live, against today
    if (still) { out.textContent = formatMonths(target); continue; }
    const dur = 700, t0 = performance.now();
    const step = now => {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);       // ease-out cubic
      out.textContent = formatMonths(Math.round(eased * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  return () => {};
}
__exp(['mount', mount]);
},
'm21': function (__exp) {
const MONTH = ym => {
  const [y, m] = ym.split('-');
  return +y * 12 + (+m - 1);
};
function totalMonths(spans, now = new Date()) {
  const cur = now.getFullYear() * 12 + now.getMonth();  // this month's index
  const runs = spans
    .map(s => [MONTH(s.from), s.to ? MONTH(s.to) : cur])
    .map(([a, b]) => [a, Math.max(a, Math.min(b, cur))])  // clamp to [from, now]
    .sort((a, b) => a[0] - b[0]);
  let total = 0;
  let start = Infinity, end = -Infinity;
  for (const [a, b] of runs) {
    if (a > end + 1) {            // a gap (or adjacency) closes the run
      if (start <= end) total += end - start + 1;
      [start, end] = [a, b];
    } else {                       // overlap -> extend, don't double-count
      end = Math.max(end, b);
    }
  }
  if (start <= end) total += end - start + 1;
  return total;
}
function formatMonths(n) {
  const y = Math.floor(n / 12), m = n % 12;
  if (y && m) return `${y} year${y > 1 ? 's' : ''}, ${m} month${m > 1 ? 's' : ''}`;
  if (y) return `${y} year${y > 1 ? 's' : ''}`;
  return `${m} month${m > 1 ? 's' : ''}`;
}
__exp(['totalMonths', totalMonths], ['formatMonths', formatMonths]);
},
'm6': function (__exp) {
function mount() {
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
__exp(['mount', mount]);
},
'm7': function (__exp) {
function mountPanel() {
  const panel = document.querySelector('#page-panel');
  if (!panel) return;
  const toggle = panel.querySelector('.panel__toggle');
  const list = panel.querySelector('#panel-list');
  const main = document.querySelector('#main');
  const sections = [...main.querySelectorAll('section')]
    .filter(s => (!s.classList.contains('hero') || s.id)
      && !s.querySelector('section'));
  const items = [];
  sections.forEach(section => {
    const heading = section.querySelector('.sectionhead__title, h1, h2, h3');
    if (!heading) return;
    let id = section.id;
    if (!id) {
      id = 'section-' + items.length;
      section.id = id;
    }
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = '#' + id;
    a.className = 'panel__link';
    a.textContent = section.dataset.label || heading.textContent;
    a.dataset.target = id;
    li.appendChild(a);
    list.appendChild(li);
    items.push({ id, el: section, link: a });
  });
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const item = items.find(i => i.id === entry.target.id);
      if (!item) return;
      if (entry.isIntersecting) {
        items.forEach(i => i.link.classList.remove('panel__link--active'));
        item.link.classList.add('panel__link--active');
      }
    });
  }, { rootMargin: '-15% 0px -65% 0px', threshold: 0 });
  items.forEach(item => observer.observe(item.el));
  list.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a) return;
    e.preventDefault();
    const target = document.getElementById(a.dataset.target);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
  toggle.addEventListener('click', () => {
    const isCollapsed = panel.classList.toggle('panel--collapsed');
    toggle.setAttribute('aria-expanded', String(!isCollapsed));
  });
  return () => observer.disconnect();
}
__exp(['mountPanel', mountPanel]);
},
'm8': function (__exp) {
function mount() {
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
    veil.hidden = !url.includes('drive.google.com');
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
__exp(['mount', mount]);
}
};
var __cache = {};
function __req(id) {
  if (__cache[id]) return __cache[id];
  var e = {};
  __cache[id] = e;
  __defs[id](function () {
    for (var i = 0; i < arguments.length; i++) e[arguments[i][0]] = arguments[i][1];
  });
  return e;
}
__req('m22');
})();

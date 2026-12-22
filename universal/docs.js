// universal/docs.js — THE document registry.
//
// Same contract as pages.js (R5): a document is declared once, here, and the
// viewer, its filter and its preview pane all read from this. Drive file IDs
// appear exactly once each (R1).
//
// ── ON "NOT DOWNLOADABLE" ────────────────────────────────────────────────────
// Nothing on this site can stop a download. The ONLY control is a Drive
// setting, applied per file:
//
//   Share → Anyone with the link → Viewer
//   Settings (gear) → uncheck "Viewers and commenters can see the option to
//                     download, print, and copy"
//
// Apply it and Drive itself hides the download, print and copy options from
// everyone who opens the link. Skip it and every file here is downloadable, no
// matter what this site does. Résumé is deliberately the exception and carries
// a real download link.
// ─────────────────────────────────────────────────────────────────────────────

/** Paste the id from https://drive.google.com/file/d/<THIS_PART>/view */
const PLACEHOLDER = 'PASTE_DRIVE_FILE_ID';

/** The normal Drive page. Cards open this in a new tab (D74). */
export const driveView     = id => `https://drive.google.com/file/d/${id}/view`;
/** The frameable endpoint. `/view` sends `x-frame-options: SAMEORIGIN` and
 *  refuses to load inside an iframe; `/preview` sends no frame headers at
 *  all (both verified 2026-12-13), so the viewer overlay loads this one.
 *  `driveView` still backs `docHref` for cards that open in a new tab. */
export const drivePreview  = id => `https://drive.google.com/file/d/${id}/preview`;
export const driveDownload = id => `https://drive.google.com/uc?export=download&id=${id}`;
/** Images load through the thumbnail endpoint; `uc?export=view` rate-limits. */
export const driveImage    = (id, w = 1600) => `https://drive.google.com/thumbnail?id=${id}&sz=w${w}`;

/* True while an entry has no usable destination. deploy-check.js reports these
   and docfinder renders them unlinked (D77).

   The first version read `(d.drive ?? '') === PLACEHOLDER || (d.url ?? '') === ''`,
   which was ALWAYS true for a Drive entry: a Drive doc legitimately has no
   `url`, so the second clause fired even after a real id was pasted in. Every
   card would have stayed unlinked forever, silently. A doc has exactly one
   kind of destination, so test the one it has. (D82) */
export const isUnset = d => (d.drive ? d.drive === PLACEHOLDER : !d.url);

/**
 * Keyed by page slug. Each entry:
 *   { id, title, eyebrow, meta, tags, desc, drive }             opens in a new tab
 *   { id, title, ..., drive, download:1 }                       ...plus a download link
 *   { id, title, ..., url }                                     any URL at all
 *
 * Fields map 1:1 onto the blog cards' fields, so both grids render through the
 * same `card` component with the same shape (D81): `eyebrow` is the context
 * line above the title, `meta` the detail below, `tags` the file type.
 *
 * `desc` is why the file matters, not a restatement of its title. Keep it under
 * ~230 characters — longer and the cards in a row go ragged.
 */
export const DOCS = {
  /* Published by user decision 2026-12-13, which reverses the D85 call that
     used to sit here: the owner weighed the harvested-PDF/scam-call risk and
     chose to ship the link anyway, so the id now lives in page source like
     every other file's. `download: true` is the second route out — the
     résumé is the one thing meant to be saved, and `uc?export=download`
     answers with a real attachment (verified: filename="IIM_Ritvik_Resume.pdf").
     The panel frames `drivePreview`, never `driveView`: /view refuses to
     frame. */
  resume: [
    { id: 'resume-pdf', title: 'Résumé, one page',
      eyebrow: 'Updated Sep 2026', meta: '1 page', tags: ['PDF'],
      drive: '1Is0o85hPexJ5NoOyzwu9rpHRyMaGm8aP', download: true,
      desc: 'The version to send on. Current role, freelance work, internship, capstone, skills split by confidence rather than by category, and qualifications.' },

  ],

  certifications: [],

  /* `cat` groups the page into the four disciplines (strategy, finance,
     marketing, analytics) — the reader's own pick from the prototype port.
     Only this list carries it; a missing cat simply means a flat list. */
  'case-competitions': [
    { id: 'catalysis', cat: 'strategy', title: 'CATALYSIS', eyebrow: 'Swaniti Initiative · 2023', meta: 'Participant', tags: ['Certificate'], url: 'https://drive.google.com/file/d/1pJKDN9PvE6F1RTsVtYYJyvbNZrmC-66h/preview', desc: 'Case competition participation certificate.' },
    { id: 'tata-steel-a-thon', cat: 'analytics', title: 'Tata Steel-a-thon', eyebrow: 'Unstop · 2022', meta: 'Participant', tags: ['Certificate'], url: 'https://drive.google.com/file/d/138L3MMtQ4OlSOFGqUP9VVIBUltlN0Np0/preview', desc: 'Case competition participation certificate.' },
    { id: 'accenture-school-challenge', cat: 'strategy', title: 'Accenture School Challenge', eyebrow: 'Unstop · 2021', meta: 'Participant', tags: ['Certificate'], url: 'https://drive.google.com/file/d/11FjnIa8vzKlGCtGeDFWv3hravuJlxd6Q/preview', desc: 'Case competition participation certificate.' },
    { id: 'amazon-ace-challenge', cat: 'analytics', title: 'Amazon ACE Challenge', eyebrow: 'Unstop · 2021', meta: 'Participant', tags: ['Certificate'], url: 'https://drive.google.com/file/d/15Lt19QQCCBKtlVm8fzU-M-9Z9XXlcUvg/preview', desc: 'Case competition participation certificate.' },
    { id: 'boat-wavemakers', cat: 'marketing', title: 'boAt Wavemakers', eyebrow: 'Unstop · 2021', meta: 'Participant', tags: ['Certificate'], url: 'https://drive.google.com/file/d/1B6qJt6CqVk56RbfkKhQYxzCEro4nVuiS/preview', desc: 'Case competition participation certificate.' },
    { id: 'unstop-ignite', cat: 'analytics', title: 'Unstop IGNITE', eyebrow: 'Unstop · 2021', meta: 'Participant', tags: ['Certificate'], url: 'https://drive.google.com/file/d/19x4zHX90RMD_D4JNRbN8XtJEYmF3gX6v/preview', desc: 'Case competition participation certificate.' },
    { id: 'bond-with-pidilite', cat: 'strategy', title: 'Bond with Pidilite', eyebrow: 'Unstop · 2021', meta: 'Participant', tags: ['Certificate'], url: 'https://drive.google.com/file/d/1MJ76-Eo1kYbb9ktTzR8rrVVxik-Zz4bg/preview', desc: 'Case competition participation certificate.' },
    { id: 'swiss-re-reimagine', cat: 'finance', title: 'Swiss Re ReImagine', eyebrow: 'Unstop · 2021', meta: 'Participant', tags: ['Certificate'], url: 'https://drive.google.com/file/d/1yw95iI-4JucD3ASLU-bIaQciJb6vvhvx/preview', desc: 'Case competition participation certificate.' },
  ],

  // Projects take any link. `embed: 1` ONLY where the host permits framing:
  // GitHub, LinkedIn and most sites send X-Frame-Options: DENY, and a blocked
  // iframe fails silently with no event to catch, so anything unmarked renders
  // as a link-out card instead of a blank rectangle.
  // Titles mark the words to catch first with <strong>. Outfit ships no
  // weight above 700 and the card title is already 700, so the Projects
  // finder drops its titles to medium to give that bold something to be
  // bold against (see docfinder.vars.css).
  projects: [
    /* PPT entries carry a relative href to the deck page instead of a
       Slides url (user decision 2026-12-20): decks open on slides.html and
       never inside a Google Slides frame. The ../ is because docs.js is only
       ever rendered into pages/*.html (render.js stamps data-root=".."),
       and docfinder.html.js keeps relative hrefs as real same-tab links. */
    { id: 'ai-requirements-copilot',
      title: '<strong>AI</strong> Requirements Copilot & Agentic Workflow <strong>Automation</strong> Agent',
      eyebrow: '2024', meta: 'Google Slides', tags: ['Case Study'],
      href: '../slides.html',
      desc: 'An AI requirements copilot alongside an agentic workflow automation agent, walked through as a deck.' },
    { id: 'banking-app-analysis',
      title: 'Banking App - <strong>Business</strong> Analysis with requirements gathering, FRD, BRD, UAT, etc.',
      eyebrow: '2024', meta: 'Business Analysis', tags: ['Case Study'],
      url: 'https://drive.google.com/file/d/1HtAGVaPEiv9sFEYP-SmJUgTm5NaZ2L_q/preview',
      desc: 'Business analysis of a banking app: requirements gathering, FRD, BRD and UAT.' },
    { id: 'super-store-looker',
      title: 'Super Store Dashboard using <strong>Google Data Studio</strong>',
      eyebrow: '2024', meta: 'Looker Studio', tags: ['Dashboard'],
      url: 'https://datastudio.google.com/embed/reporting/4bf98d62-b0ea-421f-a226-606bb0ea4e7e',
      desc: 'Super Store sales dashboard built in Looker Studio.' },
    { id: 'sales-tableau',
      title: 'Sales Dashboard based on <strong>Tableau</strong>',
      eyebrow: '2024', meta: 'Tableau', tags: ['Dashboard'],
      url: 'https://drive.google.com/file/d/1yUeyjN9YQ3V53pYgGICsWJIWRF9_mKlf/preview',
      desc: 'Sales dashboard built in Tableau.' },
    { id: 'sales-apps-script',
      title: 'Sales Dashboard based on <strong>Google Apps Scripts</strong>',
      eyebrow: '2024', meta: 'Google Apps Script', tags: ['Dashboard'],
      url: 'https://script.google.com/macros/s/AKfycbz28UWh-uLQb-X9mrjQGIVRFuYC7jUvu6Lo7g86E7aygoSLdoNhAR6yhYEskM_6R3Qh/exec',
      desc: 'Sales dashboard built with Google Apps Script.' },
    { id: 'foodie-app-pm',
      title: '<strong>Product Management</strong> for Foodie App',
      eyebrow: '2024', meta: 'Google Slides', tags: ['Case Study'],
      href: '../slides.html',
      desc: 'Product management case study for the Foodie App.' },
    { id: 'self-created-pm-case',
      title: 'Product Management for <strong>Self-Created Case Study</strong>',
      eyebrow: '2024', meta: 'Google Slides', tags: ['Case Study'],
      href: '../slides.html',
      desc: 'Self-created product management case study.' },
    { id: 'super-store-sheets',
      title: 'Super Store Dashboard based on <strong>MS-Excel/ Google Sheets</strong>',
      eyebrow: '2024', meta: 'Google Sheets', tags: ['Dashboard'],
      url: 'https://docs.google.com/spreadsheets/d/1TDzzckIw7orOFj9_5vDGvDq6Q3QaRHZMqFGY3RLbfLw/preview',
      desc: 'Super Store dashboard built in Google Sheets.' },
  ],
};

/** Blog proof images, keyed by post slug. Each entry is `{ file, w, h }`:
 *  a local file under assets/ (self-hosted — a Drive thumbnail failed to
 *  render for a visitor, and a proof that does not load is worse than no
 *  proof, so nothing at view time leaves the site). w/h set the frame to the
 *  photo's real ratio so `cover` never crops the sides of a wide shot. An
 *  optional `link` renders an "Official Website Link" button under that
 *  photo. The old Drive `{ id }` form still works as a fallback. */
export const BLOG_PROOFS = {
  'blog-1': [{ file: 'proofs/blog-1-proof-1.jpg', w: 1200, h: 645,
    link: 'https://www.guinnessworldrecords.com/world-records/647333-largest-honey-cake' }],
  'blog-2': [{ file: 'proofs/blog-2-proof-1.jpg', w: 1200, h: 800 }],
};

/** Where a card points. Cards render this either as a new-tab link or, on
    the three pages that pass `viewer: true` to DocFinder, inside the
    overlay's iframe (components/viewer/). A host that refuses framing shows
    a blank panel, so Drive entries frame `drivePreview` instead (the D74
    X-Frame-Options lesson): `/view` answers SAMEORIGIN and will not load in
    an iframe, `/preview` sends no frame headers at all. The viewer bar
    carries no "open in a new tab" button (removed 2026-12-13), so a file
    that refuses to load is dismissed with the ✕ or Escape rather than
    opened elsewhere. */
export const docHref = d => (d.drive ? driveView(d.drive) : d.url);

/* hideLinks was retired 2026-12-13 (user decision): Case Competitions and
   Projects now pass `viewer: true` and publish their URLs through the
   overlay, so nothing calls it any more and it is dead code by R8. The
   policy it encoded survives where it still matters: the Résumé now ships
   its Drive id in page source, an explicit user reversal of D85 the same
   day (the harvested-PDF/scam-call risk was accepted, and `download: true`
   is the second route out), and Certifications carries its URLs
   page-locally until they are filled in. Deploy-check reads this registry
   directly either way. */

/** Only Drive entries flagged `download` get a real save link. */
export const docDownload = d => (d.download && d.drive ? driveDownload(d.drive) : null);

/** A small `Button.html()` spec for "here's the proof" on a page that isn't
 *  a DocFinder grid (Education, Internship, PoRs — one Timeline item, one
 *  certificate, not a searchable list). Same pending contract as every other
 *  document: renders a real, honest, disabled button rather than nothing at
 *  all until a real Drive id replaces the placeholder. */
export function proofAction(d, label = 'View certificate') {
  const pending = !d || isUnset(d);
  return {
    label: pending ? 'Not linked yet' : label,
    href: pending ? undefined : docHref(d),
    external: !pending,
    size: 'sm',
    icon: 'arrow',
    attrs: pending ? 'disabled aria-disabled="true"' : '',
  };
}

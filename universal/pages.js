// universal/pages.js. THE page registry (R5).
// Nav, search, sitemap, <title>, breadcrumbs and the static-HTML generator all
// read from here. Nothing else in the codebase may declare a page.

// Written once, used by SITE and by the social row below it (R1). These were
// duplicated as literals inside `socials` until the phone number was added.
const EMAIL = 'ritvik.sulekh@outlook.com';

/* The default origin, kept as a named constant so `deploy-check.js` can compare
   against it exactly. It used to grep for the owner's surname, which meant
   RENAMING THE SITE silently disabled the guard and the placeholder would have
   reported as configured. A default should be recognised by identity, never by
   a substring of content that is expected to change. (D83) */
export const PLACEHOLDER_ORIGIN = 'https://ritviksulekh.github.io';

export const SITE = {
  name:    'Ritvik Sulekh',
  role:    'AI Business Analyst & Strategist',
  tagline: 'Early-career analyst. I measure before I recommend, even when the project is small.',
  // Footer CTA line. Content belongs here, not hardcoded in a component (R1).
  ctaText: 'Looking for a first full-time business analyst role.',

  // Set true to show emoji page icons in nav, search, footer and directory.
  showEmoji: false,
  email:   EMAIL,
  origin:  PLACEHOLDER_ORIGIN,   // replace with the real Pages URL before publishing
  base:    '',                 // set to '/repo-name' if hosted on a GitHub project page
  location:'Ahmedabad, India · Remote or Onsite',

  // Link-preview image, relative to the site root, e.g. 'assets/og.png'.
  // Empty = no og:image tag at all, which is correct: a tag pointing at a
  // missing file renders a BROKEN preview card, which looks worse than the
  // plain text one platforms fall back to. Needs a real raster file at
  // 1200x630 (PNG or JPG); SVG is not supported by LinkedIn or WhatsApp.
  ogImage: 'assets/og.png',

  // Profile picture, a file in assets/. Drop one in with this name and the next
  // build uses it; until then home shows initials rather than a broken image
  // (D97). Square, ideally 224px or larger so it stays sharp on a 2x screen.
  photo: 'profile.jpg',

  // ── Optional search logging (universal/analytics.js) ──────────────────────
  // Empty = OFF: nothing is sent, no extra request, no privacy notice needed.
  // To enable, paste your Apps Script Web App /exec URL. See build/apps-script/.
  // NOTE: this URL and token ship in client JS and are therefore PUBLIC. the
  // endpoint is a world-writable append. Treat the sheet as disposable.
  searchLog: '',
  searchLogToken: '',

  // Contact-form endpoint. Can be the SAME Apps Script URL as searchLog. the
  // script routes on payload `type`. Empty = the form reports a send failure
  // and points the visitor at the mailto link instead.
  contactForm: '',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ritviks555/',         icon: 'linkedin' },
    { label: 'Email',    href: `mailto:${EMAIL}`,            icon: 'mail'     },
  ],
};

export const PAGES = [
  // ONE TOPIC PER PAGE (D34). A visitor who wants projects goes to Projects;
  // they never hunt for it inside a merged page. Home is a DIRECTORY that
  // links here, not a copy of what lives here.
  //
  // Four sections, because four dropdowns is what the bar fits at 900px (D47).
  // Adding a fifth means re-proving the navbar width model, not just adding a
  // line here.

  { slug: 'index', title: 'Home', section: '', nav: false, emoji: '🏠',
    desc: 'Early-career business analyst. 10+ months in, and every claim here has a number behind it.',
    tags: ['home', 'start', 'overview', 'landing'] },

  /* ── Profile: who I am on paper ─────────────────────────────────────────── */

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

  /* ── Experience: work actually held ─────────────────────────────────────── */

  { slug: 'work-experience', title: 'Work Experience', section: 'Experience', emoji: '💼',
    desc: '10+ months and counting as a business analyst. Current, continuing role.',
    tags: ['job', 'current role', 'analyst', 'full time', 'employment', 'career'] },

  { slug: 'internship', title: 'Internships', section: 'Experience', emoji: '🌱',
    desc: 'Ten weeks in operations before final year. Where the analyst work started.',
    tags: ['intern', 'summer', 'trainee', 'placement', 'operations'] },

  { slug: 'freelance', title: 'Freelance', section: 'Experience', emoji: '🧾',
    desc: 'Three paid engagements alongside study, mostly data cleanup and reporting.',
    tags: ['freelance', 'contract', 'client', 'consulting', 'side work', 'paid'] },

  /* ── Work: things produced ──────────────────────────────────────────────── */

  { slug: 'projects', title: 'Projects', section: 'Work', emoji: '📁',
    desc: 'Eight projects with the method and the numbers, not just the screenshots.',
    tags: ['portfolio', 'work', 'projects', 'showcase', 'analysis', 'dashboard'] },

  { slug: 'case-competitions', title: 'Case Competitions', section: 'Work', emoji: '🏆',
    desc: 'Five competitions, two finals, one win. Including the ones I lost.',
    tags: ['competition', 'case comp', 'contest', 'finalist', 'team', 'pitch'] },

  { slug: 'publications', title: 'Publications', section: 'Work', emoji: '📰',
    desc: 'Two published pieces and a conference poster, all peer reviewed.',
    tags: ['published', 'paper', 'journal', 'research', 'poster', 'conference'] },

  /* ── Signal: what is said in public ─────────────────────────────────────── */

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

  /* ── Contact ────────────────────────────────────────────────────────────── */

  { slug: 'lets-connect', title: 'Let’s Connect', section: 'Contact', emoji: '📬',
    desc: 'Email and LinkedIn, plus what I am currently open to.',
    tags: ['contact', 'email', 'linkedin', 'hire', 'reach out',
           'get in touch', 'connect', 'message'] },

];

/* Page icons. OFF: emoji are redrawn by each OS vendor every few years and
   render differently on every platform, so they date a page that is meant to
   last (web.md §8b, D37). The `emoji` field is kept on each entry so this is a
   one-line reversal. Every renderer asks through here, never for p.emoji.
   `force` is the per-page exception (hero eyebrows on Blogs, Résumé and Let's
   Connect): those three opt in individually, the site-wide flag stays off. */
export const pageIcon = (p, force = false) =>
  ((force || SITE.showEmoji) ? (p.emoji ?? '') : '');

export const bySlug   = Object.fromEntries(PAGES.map(p => [p.slug, p]));
export const SECTIONS = [...new Set(PAGES.map(p => p.section).filter(Boolean))];
export const navPages = PAGES.filter(p => p.nav !== false);

/* ── Link resolution ────────────────────────────────────────────────────────
   Output layout:  /index.html   /pages/<slug>.html   /assets/*
   Pages sit at two different depths, so every link is built from a per-page
   "path back to the site root" instead of being written root-absolute.

   ROOT-ABSOLUTE PATHS ARE BANNED (web.md D9): "/assets/site.css" resolves to
   the drive root under file:// and to the domain root on a GitHub project
   page. in both cases the stylesheet silently fails to load.

   The prefix is resolved from <html data-root>, which render.js stamps, so the
   identical code works at build time in Node and at runtime in the browser
   (search results are built client-side and must resolve correctly too).
   ──────────────────────────────────────────────────────────────────────── */

let BUILD_ROOT = '.';

/** Build-time only: render.js sets this before rendering each page. */
export const setRoot = rel => { BUILD_ROOT = rel; };

const root = () => (typeof document !== 'undefined'
  ? (document.documentElement.dataset.root || '.')
  : BUILD_ROOT);

export const href  = slug => slug === 'index'
  ? `${root()}/index.html`
  : `${root()}/pages/${slug}.html`;

export const asset = path => `${root()}/assets/${path}`;

/** A pre-filled request mailto for one private item: subject
 *  `Request: <item>`, body greeting SITE.name and naming that item only.
 *  The body carries no URLs (D85): it asks for the file, it never leaks a
 *  link. Powers the request buttons on Certifications, Projects and Case
 *  Competitions. */
export const requestHref = item =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(`Request: ${item}`)}` +
  `&body=${encodeURIComponent(`Hi ${SITE.name},

I found your portfolio and would like access to:

"${item}"

Could you share the file or verification link with me?

Thanks,
`)}`;

/* `absolute()` used to live here. It is only ever called by render.js for
   canonical tags and sitemap.xml, and this module is bundled whole into the
   client (the packer does not tree-shake), so it was shipping to every visitor
   to serve the build. Moved to build/absolute.js (D96). */

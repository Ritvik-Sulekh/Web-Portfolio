// content/lets-connect.page.js
//
// Every route in one place, each one a real link rather than text to copy out.
// Details come from SITE (R5), so changing the phone number is still one edit
// and this page cannot drift from the footer.

import { existsSync } from 'node:fs';
import { dirname, resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { Hero } from '../components/hero/hero.html.js';
import { Section } from '../components/section/section.html.js';
import { DocFinder } from '../components/docfinder/docfinder.html.js';
import { Prose } from '../components/prose/prose.html.js';
import { BizCard } from '../components/bizcard/bizcard.html.js';
import { SITE, bySlug, asset, pageIcon } from '../universal/pages.js';

const page = bySlug['lets-connect'];

/* Same build-time existence check index.page.js uses for the avatar photo
   (D97): drop a file at this path and the next build picks it up, no code
   change needed. Until then the card's centre slot renders empty on purpose. */
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
/* The shareable card keeps the full-size logo; the routes card is displayed
   at 72px, so it gets the 144px export (1.0 MB -> 31 KB, A4). */
const LOGO_FILE = 'card-logo-144.png';
const hasCardLogo = existsSync(join(ROOT, 'assets', LOGO_FILE));

/* `url` rather than `drive`, so DocFinder links them directly and never labels
   them as awaiting a file id (D85). mailto: and tel: are deliberately not
   marked external — a new tab for a mail client is meaningless.
   Mail only on this page (user call): LinkedIn stays everywhere else —
   footer, schema, shareable card — just not as a route here. */
const ROUTES = SITE.socials.filter(s => s.href.startsWith('mailto:')).map(s => ({
  id: s.icon,
  icon: s.icon,
  title: s.label,
  eyebrow: s.icon === 'mail' ? 'Fastest' : 'Anytime',
  meta: s.href.startsWith('mailto:') ? SITE.email
      : s.href.replace(/^https?:\/\//, ''),
  tags: [s.icon === 'mail' ? 'Direct' : 'Profile'],
  desc: {
    Email:    'The one I check. Say what the role is and I will reply with whether I am a fit, including when I am not.',
  }[s.label] ?? '',
  href: s.href,
}));

export const head = { title: page.title, desc: page.desc };

export const body = () => `
${Hero.html({
  variant: 'page compact',
  eyebrow: `${pageIcon(page, true)} Contact`,
  title: 'Let’s connect',
  lead: `${SITE.ctaText} Every route below reaches me directly.`,
  meta: [
    { icon: 'pin',      text: SITE.location },
    { icon: 'calendar', text: 'Available from March, 90 days notice' },
  ],
})}

${Section.html({
  variant: 'tight',
  body: DocFinder.html({ id: 'connect', docs: ROUTES,
    label: 'Filter contact routes',
    noun: ROUTES.length === 1 ? 'way to reach me' : 'ways to reach me' }),
})}

${/* Centre of the page, not a page of its own (the ask was explicit): one
      shareable card, not a full layout built around it. Same SITE fields as
      the routes above, so it never says something they do not. */''}
${Section.html({
  variant: 'tight surface green ruled narrow',
  eyebrow: 'Shareable',
  title: 'Save my details',
  body: BizCard.html({ logoSrc: hasCardLogo ? asset(LOGO_FILE) : undefined }),
})}

${Section.html({
  variant: 'tight surface ruled narrow',
  eyebrow: 'What helps',
  title: 'If you are hiring',
  body: Prose.html({ body: Prose.list([
    'The role and the team it sits in, so I can tell you honestly whether 10+ months is enough for it.',
    'Whether it is remote/hybrid/onsite. Both work; I would rather know first.',
    'A rough timeline. I am on 90 days notice.',
  ])}),
})}
`;

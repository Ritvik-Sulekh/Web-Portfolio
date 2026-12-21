// content/index.page.js
//
// A FINDING AID, NOT A PITCH (D41).
//
// Three readers arrive: an HR screener checking eligibility, a recruiter after
// the résumé, a hiring manager wanting the work. All three are LOOKING FOR
// something specific. None arrived to be persuaded.
//
// The page index is in the navbar, here as on every other page, so nothing on
// this page repeats it (D42). What is left is identity and the few facts a
// screener checks first, carried in the hero meta rather than a separate
// block, because two lines do not need a component (D52).

import { existsSync } from 'node:fs';
import { dirname, resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { Hero } from '../components/hero/hero.html.js';
import { Avatar } from '../components/avatar/avatar.html.js';
import { Globe } from '../components/globe/globe.html.js';
import { Section } from '../components/section/section.html.js';
import { Card } from '../components/card/card.html.js';
import { PeekabooMaid } from '../components/peekaboo-maid/peekaboo-maid.html.js';
import { SnowDay } from '../components/snow-day/snow-day.html.js';
import { SITE, asset } from '../universal/pages.js';

/* Build-time existence check. Content modules are only ever imported by
   render.js in Node — they are not part of the client bundle — so `node:fs`
   here is safe and never ships. Without it a missing assets/profile.jpg would
   render as a broken-image icon on the home page, which CSS cannot detect and
   cannot hide (D97). */
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const hasPhoto = Boolean(SITE.photo) && existsSync(join(ROOT, 'assets', SITE.photo));

export const head = {
  title: `${SITE.name} · ${SITE.role}`,
  desc: SITE.tagline,
};

export const body = () => `
${Hero.html({
  id: 'intro',
  label: 'Introduction',
  variant: 'tint',
  aside: Avatar.html({
    src: hasPhoto ? asset(SITE.photo) : undefined,
    name: SITE.name,
    alt: `${SITE.name}, ${SITE.role}`,
  }),
  eyebrow: SITE.role,
  title: SITE.name,
  lead: '<span style="color: var(--color-highlight);">Resilience turns setbacks into bounce-backs.</span> <br> <span style="font-size: 1rem;"> Senior Business Analyst, 10+ months into a first role. I hand-sorted 555+ invoices.</span>',
  meta: [
    { icon: 'pin',      text: 'IIM Udaipur Graduate' },
    { icon: 'spark',    text: 'Guinness World Record Breaker' },
    { icon: 'search',   text: 'Open to full-time AI-powered Business Analyst/ Strategist role' },
    { icon: 'calendar', text: 'Available after 90 days notice (negotiable)' },
  ],
  trailing: Globe.html({
    lat: 22, lon: 78,
    markers: [
      { lat: 23.03, lon: 72.58, label: 'Ahmedabad, India' },
      { lat: 17.38, lon: 78.49, label: 'Hyderabad, India' },
      { lat: 25.2048, lon: 55.2708, label: 'Dubai, UAE' },
    ],
  }),
})}
${Section.html({
  id: 'portfolio',
  variant: 'surface ruled',
  eyebrow: 'Portfolio',
  title: 'Portfolio as PPT',
  lead: 'A slide deck version of my portfolio, ready to present or share.',
  /* The point-6 stage: the maid's pieces paint behind the card (her slot
     is z-index 0, the card 2) and the sledding strip rides inside the
     card's desc, which renders inside <p> — hence SnowDay's spans. */
  body: `<div class="pfstage">
${PeekabooMaid.html()}
${Card.html({
  variant: 'flat',
  eyebrow: 'Deck',
  title: 'Sledding to the slides',
  desc: SnowDay.html(),
  actions: [{ label: 'View PPT Portfolio', href: 'slides.html' }],
})}
</div>`,
})}
`;
// content/case-competitions.page.js
// The viewer IS the page (D69). The five competitions, the stat tiles and the
// per-competition narrative were removed: the decks say more than a summary of
// them does, and the page exists to let someone read the decks.
//
// Prototype port (approved): the notice callout, the four discipline groups
// and the "What can be shared" explainer — every piece rendered through
// existing components in site tokens, with ported copy scrubbed of em dashes
// (R14). The copy-email section head, the request buttons and the verifying
// CTA band were removed 2026-12-13: the preview panel is the route in now.

import { Hero } from '../components/hero/hero.html.js';
import { Section } from '../components/section/section.html.js';
import { DocFinder } from '../components/docfinder/docfinder.html.js';
import { Card } from '../components/card/card.html.js';
import { Viewer } from '../components/viewer/viewer.html.js';
import { bySlug } from '../universal/pages.js';
import { DOCS } from '../universal/docs.js';

const page = bySlug['case-competitions'];

export const head = { title: page.title, desc: page.desc };

/* The four disciplines, in the prototype's order. Every entry in docs.js
   carries a matching `cat`, so no competition falls out of the groups. */
const DISCIPLINES = ['strategy', 'finance', 'marketing', 'analytics'];

/* `hideLinks` is deliberately NOT called here any more (user decision,
   2026-12-13): the Drive preview URLs now ship, because `viewer: true` below
   opens them in the page's overlay instead of as bare links. Résumé stays
   unlinked by design (D85) — that part is unchanged. */
const docs = DOCS['case-competitions'];
const sections = DISCIPLINES.map(cat => ({
  title: cat[0].toUpperCase() + cat.slice(1),
  docs: docs.filter(d => d.cat === cat),
}));

const notice = Card.html({
  variant: 'flat notice',
  icon: 'shield',
  title: 'Certificates you can open here',
  desc: "Every participation certificate opens in the preview panel straight from its card, no request needed.",
});

export const body = () => `
${Hero.html({
  variant: 'page compact',
  eyebrow: 'Case Competitions',
  title: 'Proof of My Participation',
  lead: 'Eight competitions, each with a participation certificate.',
})}

${Section.html({
  variant: 'flush',
  body: notice,
})}

${Section.html({
  variant: 'tight',
  title: 'Events &amp; challenges',
  lead: 'Open a category, or search by organiser or theme.',
  body: DocFinder.html({ id: 'comps', docs, sections,
    variant: 'row story', viewer: true,
    label: 'Filter competitions', noun: 'competitions' }),
})}

${Section.html({
  variant: 'surface',
  title: 'What can be shared',
  body: `
    <ol class="steps">
      <li>
        <h3>Participation certificate</h3>
        <p>A clear scan or PDF of the certificate, with the organiser, event and year visible.</p>
      </li>
      <li>
        <h3>Organiser reference</h3>
        <p>The event page or contact, so a certificate can be verified independently.</p>
      </li>
      <li>
        <h3>Context on the work</h3>
        <p>I can talk through the case, our approach and my role, because the original briefs weren't all kept.</p>
      </li>
    </ol>
    ${Card.html({
      variant: 'flat notice',
      title: 'Why the task details are thin',
      desc: "Case briefs are usually circulated as temporary files and many events don't return the deck. The certificates exist; the prompt documents mostly don't.",
    })}`,
})}
${Viewer.html()}
`;

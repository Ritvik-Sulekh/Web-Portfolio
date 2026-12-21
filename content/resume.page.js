// content/resume.page.js
//
// Files only, no text résumé. See D71 in web.md for the full reasoning and the
// one consequence worth knowing; not restated here.

import { Hero } from '../components/hero/hero.html.js';
import { Section } from '../components/section/section.html.js';
import { DocFinder } from '../components/docfinder/docfinder.html.js';
import { Viewer } from '../components/viewer/viewer.html.js';
import { SITE, bySlug, pageIcon } from '../universal/pages.js';
import { esc } from '../universal/dom.js';
import { DOCS } from '../universal/docs.js';

const page = bySlug.resume;

export const head = { title: page.title, desc: page.desc };

export const body = () => `
${Hero.html({
  variant: 'page compact',
  eyebrow: `${pageIcon(page, true)} Résumé`,
  title: SITE.name,
  // `lead` accepts markup by design, so a caller injecting plain data escapes
  // it here. SITE.role contains an ampersand (D100).
  lead: `${esc(SITE.role)} · ${esc(SITE.location)}`,
  meta: [
    { icon: 'mail',  text: SITE.email },
  ],
})}

${Section.html({
  variant: 'flush',
  body: DocFinder.html({ id: 'cv', docs: DOCS.resume, variant: 'row story',
    viewer: true, label: 'Filter résumé files' }),
})}
${Viewer.html()}
`;

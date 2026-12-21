// content/skills.page.js
//
// 20 category cards, each containing its skills as non-clickable button-style tags.
// Capability categories come first (what a recruiter scans for); the tool
// categories keep their order below. Each skill sits in exactly one card —
// nothing is duplicated across categories.

import { Hero } from '../components/hero/hero.html.js';
import { Section } from '../components/section/section.html.js';
import { Card } from '../components/card/card.html.js';
import { CardTag } from '../components/card/sub/cardtag/cardtag.html.js';
import { DocFinder } from '../components/docfinder/docfinder.html.js';
import { bySlug } from '../universal/pages.js';

const page = bySlug['skills'];

const SKILLS = [
  /* ── Capabilities ─────────────────────────────────────────────────────── */
  { id: 'business-analysis', title: 'Business Analysis', category: 'Business Analysis' },
  { id: 'requirements-engineering', title: 'Requirements Engineering', category: 'Business Analysis' },
  { id: 'solution-design', title: 'Solution Design', category: 'Business Analysis' },
  { id: 'bpmn', title: 'BPMN', category: 'Business Analysis' },
  { id: 'iiba-cbap', title: 'IIBA / CBAP', category: 'Business Analysis' },

  { id: 'data-modeling', title: 'Data Modeling', category: 'Data & Governance' },
  { id: 'data-governance', title: 'Data Governance', category: 'Data & Governance' },
  { id: 'data-quality-management', title: 'Data Quality Management', category: 'Data & Governance' },
  { id: 'data-strategy', title: 'Data Strategy', category: 'Data & Governance' },
  { id: 'data-analysis-soft', title: 'Data Analysis', category: 'Data & Governance' },

  { id: 'business-case-development', title: 'Business Case Development', category: 'Finance & Business Cases' },
  { id: 'roi-cost-benefit', title: 'ROI & Cost-Benefit Analysis', category: 'Finance & Business Cases' },
  { id: 'ai-opex-modeling', title: 'AI OpEx Modeling', category: 'Finance & Business Cases' },

  { id: 'make-vs-buy', title: 'Make-vs-Buy Analysis', category: 'Decision Analysis' },
  { id: 'vendor-evaluation', title: 'Vendor Evaluation', category: 'Decision Analysis' },
  { id: 'critical-thinking', title: 'Critical Thinking', category: 'Decision Analysis' },

  { id: 'strategic-consulting', title: 'Strategic Consulting', category: 'Strategic Advisory' },
  { id: 'pre-sales-support', title: 'Pre-Sales Support', category: 'Strategic Advisory' },
  { id: 'domain-expertise', title: 'Domain Expertise', category: 'Strategic Advisory' },

  { id: 'generative-ai', title: 'Generative AI', category: 'Generative AI' },
  { id: 'llm-rag', title: 'LLM & RAG', category: 'Generative AI' },
  { id: 'prompt-engineering', title: 'Prompt Engineering', category: 'Generative AI' },
  { id: 'perplexity', title: 'Perplexity', category: 'Generative AI' },
  { id: 'claude', title: 'Claude', category: 'Generative AI' },
  { id: 'chatgpt', title: 'ChatGPT', category: 'Generative AI' },
  { id: 'grok', title: 'Grok', category: 'Generative AI' },
  { id: 'gemini', title: 'Gemini', category: 'Generative AI' },

  { id: 'ai-ml-lifecycle', title: 'AI/ML Lifecycle', category: 'AI/ML Engineering' },
  { id: 'model-evaluation', title: 'Model Evaluation', category: 'AI/ML Engineering' },
  { id: 'mlops-awareness', title: 'MLOps Awareness', category: 'AI/ML Engineering' },
  { id: 'automation-rpa', title: 'Automation & RPA', category: 'AI/ML Engineering' },

  { id: 'ai-usecase-feasibility', title: 'AI Use-Case Feasibility', category: 'AI Governance & Risk' },
  { id: 'ai-risk-governance', title: 'AI Risk & Governance', category: 'AI Governance & Risk' },
  { id: 'responsible-ai', title: 'Responsible AI', category: 'AI Governance & Risk' },
  { id: 'bias-ethics-assessment', title: 'Bias & Ethics Assessment', category: 'AI Governance & Risk' },

  { id: 'agile-scrum', title: 'Agile / Scrum', category: 'Agile & Delivery' },
  { id: 'jira', title: 'Jira', category: 'Agile & Delivery' },
  { id: 'delivery-leadership', title: 'Delivery & Leadership', category: 'Agile & Delivery' },
  { id: 'change-management', title: 'Change Management', category: 'Agile & Delivery' },
  { id: 'benefit-realization', title: 'Benefit Realization', category: 'Agile & Delivery' },

  { id: 'prd-user-stories', title: 'PRD & User Stories', category: 'Product Management' },
  { id: 'product-backlog-management', title: 'Product Backlog Management', category: 'Product Management' },
  { id: 'prioritization-rice-wsjf', title: 'Prioritization (RICE / WSJF)', category: 'Product Management' },

  { id: 'team-leadership', title: 'Team Leadership', category: 'Leadership & Mentorship' },
  { id: 'cross-functional-leadership', title: 'Cross-Functional Leadership', category: 'Leadership & Mentorship' },
  { id: 'mentorship', title: 'Mentorship', category: 'Leadership & Mentorship' },

  { id: 'communication-negotiation', title: 'Communication & Negotiation', category: 'Communication & Influence' },
  { id: 'executive-communication', title: 'Executive Communication', category: 'Communication & Influence' },
  { id: 'stakeholder-management', title: 'Stakeholder Management', category: 'Communication & Influence' },

  { id: 'gdpr', title: 'GDPR', category: 'Frameworks & Compliance' },
  { id: 'nist-ai-rmf', title: 'NIST AI RMF', category: 'Frameworks & Compliance' },
  { id: 'eu-ai-act', title: 'EU AI Act', category: 'Frameworks & Compliance' },

  /* ── Tools ───────────────────────────────────────────────────────────── */
  { id: 'tableau', title: 'Tableau', category: 'Analytics & BI' },
  { id: 'power-bi', title: 'Power BI', category: 'Analytics & BI' },
  { id: 'looker', title: 'Google Looker Studio', category: 'Analytics & BI' },
  { id: 'spss', title: 'SPSS', category: 'Analytics & BI' },
  { id: 'jmp-pro', title: 'JMP Pro', category: 'Analytics & BI' },

  { id: 'ms-excel', title: 'MS Excel', category: 'Office & Productivity' },
  { id: 'ms-powerpoint', title: 'MS PowerPoint', category: 'Office & Productivity' },
  { id: 'ms-word', title: 'MS Word', category: 'Office & Productivity' },

  { id: 'google-analytics', title: 'Google Analytics', category: 'Marketing Tools' },
  { id: 'hubspot', title: 'HubSpot', category: 'Marketing Tools' },
  { id: 'omnisend', title: 'Omnisend', category: 'Marketing Tools' },
  { id: 'webengage', title: 'WebEngage', category: 'Marketing Tools' },
  { id: 'zoho-crm', title: 'Zoho CRM', category: 'Marketing Tools' },

  { id: 'petpooja', title: 'PetPooja ERP', category: 'ERP' },
  { id: 'posist', title: 'Posist ERP', category: 'ERP' },

  { id: 'linux', title: 'Linux', category: 'Dev Tools' },
  { id: 'github', title: 'GitHub', category: 'Dev Tools' },

  { id: 'python', title: 'Python', category: 'Programming' },
  { id: 'sql', title: 'SQL', category: 'Programming' },
  { id: 'html', title: 'HTML', category: 'Programming' },
  { id: 'css', title: 'CSS', category: 'Programming' },
  { id: 'javascript', title: 'JavaScript', category: 'Programming' },

  { id: 'coreldraw', title: 'CorelDraw', category: 'Design' },
  { id: 'photoshop', title: 'Photoshop', category: 'Design' },
  { id: 'illustrator', title: 'Illustrator', category: 'Design' },
  { id: 'figma', title: 'Figma', category: 'Design' },
  { id: 'canva', title: 'Canva', category: 'Design' },
];

const CATEGORIES = [...new Set(SKILLS.map(s => s.category))];

/* One glyph per category for the card's icon tile. Keys must match the
   category strings exactly; the check below fails the build if a card would
   silently render without a tile. */
const CATEGORY_ICONS = {
  'Business Analysis':         'doc',
  'Data & Governance':         'database',
  'Finance & Business Cases':  'wallet',
  'Decision Analysis':         'decision',
  'Strategic Advisory':        'compass',
  'Generative AI':             'spark',
  'AI/ML Engineering':         'cpu',
  'AI Governance & Risk':      'shield',
  'Agile & Delivery':          'loop',
  'Product Management':        'layers',
  'Leadership & Mentorship':   'users',
  'Communication & Influence': 'chat',
  'Frameworks & Compliance':   'award',
  'Analytics & BI':            'chart',
  'Office & Productivity':     'grid',
  'Marketing Tools':           'send',
  'ERP':                       'box',
  'Dev Tools':                 'terminal',
  'Programming':               'code',
  'Design':                    'palette',
};

for (const cat of CATEGORIES) {
  if (!CATEGORY_ICONS[cat]) throw new Error(`skills: no icon for "${cat}"`);
}

const skillTag = s => CardTag.html({ label: s.title, variant: 'chip' });

const categoryCard = cat => {
  // A–Z inside the card, so a reader can scan for one skill instead of
  // reading the whole chip cloud in insertion order.
  const skills = SKILLS.filter(s => s.category === cat)
    .sort((a, b) => a.title.localeCompare(b.title));
  const tags = skills.map(skillTag).join('');
  return Card.html({
    title: cat,
    icon: CATEGORY_ICONS[cat],
    // span, not div: a div here would be reparented out of the card__desc
    // <p>, leaving an empty paragraph behind.
    desc: `<span style="display:flex;flex-wrap:wrap;gap:.5rem">${tags}</span>`,
    meta: `${skills.length} skills`,
    level: 3,
    // No `row`: the flat zebra bar treatment was dropped 2026-12-13 for the
    // boxed chrome every other card page uses (white surface, radius-4,
    // hairline, shadow-1, accent underline under the title).
  });
};

export const head = { title: page.title, desc: page.desc };

export const body = () => `
${Hero.html({
  variant: 'page compact',
  eyebrow: 'Profile',
  title: 'Skills',
  lead: `${SKILLS.length} skills across ${CATEGORIES.length} categories. Click a category card to see its skills.`,
})}

${Section.html({
  variant: 'tight',
  /* One call instead of the 20 lines of markup this used to hand-roll (R1).
     The component owns the search box, the count, the empty state and the
     wrapper; the four overrides are the only things it cannot infer. */
  body: DocFinder.html({
    id: 'skills',
    docs: CATEGORIES,
    // Adds `.docfinder--rows` (single column) and nothing else: `render`
    // replaces the card below, so no row chrome lands on these boxed cards.
    variant: 'row',
    render: categoryCard,
    // Every skill title in that category plus the category name, so a query
    // for one tool reaches its card even though no card body lists it.
    find: cat => SKILLS.filter(s => s.category === cat)
      .map(s => `${s.title} ${s.category}`),
    label: 'Search skills',
    // 79 skills sit behind 20 cards, so the component's own card count
    // would understate what a query can reach.
    placeholder: `Search ${SKILLS.length} skills`,
    // `.docfinder--rows` zeroes --grid-gap, which suits rows separated by a
    // hairline but stacks these boxed cards flush. Space back, column kept.
    gap: 'var(--space-4)',
  }),
})}
`;

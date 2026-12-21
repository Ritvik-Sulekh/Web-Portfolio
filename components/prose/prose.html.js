// components/prose/prose.html.js

/** @param {{body:string, variant?:string, tag?:string}} p */
export const Prose = {
  html({ body = '', variant = '', tag = 'div' } = {}) {
    const cls = ['prose',
      ...String(variant).split(' ').filter(Boolean).map(v => `prose--${v}`),
    ].join(' ');
    return `<${tag} class="${cls}">${body}</${tag}>`;
  },

  /** Paragraph helper so page files never hand-write <p> soup. */
  paras: (...ps) => ps.map(t => `<p>${t}</p>`).join(''),

  /** Bulleted list helper. */
  list: (items, ordered = false) => {
    const t = ordered ? 'ol' : 'ul';
    return `<${t}>${items.map(i => `<li>${i}</li>`).join('')}</${t}>`;
  },
};

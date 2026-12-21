// components/tablist/tablist.js — ARIA tabs: roving tabindex + arrow keys.

import { qsa, on } from '../../universal/dom.js';

export function mount(root = document) {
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

// components/navbar/sub/themetoggle/themetoggle.js
// Owns only the button; all theme state lives in universal/theme.js.

import { qs, on } from '../../../../universal/dom.js';
import { toggleTheme, getEffective, watchSystem } from '../../../../universal/theme.js';

export function mount(root = document) {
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
      // Paint the swap through a view transition where supported.
      if (document.startViewTransition) document.startViewTransition(toggleTheme);
      else toggleTheme();
    }),
    on(window, 'themechange', sync),
  ];

  return () => offs.forEach(o => o());
}

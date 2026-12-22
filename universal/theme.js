// universal/theme.js — light/dark: set, persist, and follow the system when the
// user has not chosen. Only ever writes data-theme on <html>; never touches CSS.

const KEY = 'theme';
const root = document.documentElement;

const store = {
  get() { try { return localStorage.getItem(KEY); } catch { return null; } },
  set(v) {
    try { v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY); }
    catch { /* private mode, blocked site data — ignore */ }
  },
};

/** 'light' | 'dark' | null (null = follow system) */
export const getPreference = () => store.get();

/** What the user is actually looking at right now. */
export const getEffective = () =>
  store.get() ??
  (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

export function setTheme(next) {
  if (next) { root.dataset.theme = next; store.set(next); }
  else      { delete root.dataset.theme; store.set(null); }
  dispatchEvent(new CustomEvent('themechange', { detail: { theme: getEffective() } }));
}

export const toggleTheme = () =>
  setTheme(getEffective() === 'dark' ? 'light' : 'dark');

/** Keep in sync with the OS while the user is following the system. */
export function watchSystem() {
  return matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (!store.get()) {
      dispatchEvent(new CustomEvent('themechange', { detail: { theme: getEffective() } }));
    }
  });
}

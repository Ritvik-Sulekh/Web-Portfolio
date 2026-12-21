// universal/analytics.js — optional search-query beacon.
//
// INERT until SITE.searchLog is set in universal/pages.js. With it empty this
// module registers nothing, sends nothing, and costs the site zero requests.
//
// Sends text/plain so the browser issues no CORS preflight (Apps Script web
// apps do not answer OPTIONS). We never read the response, so an opaque
// result is fine and a failure is silent by design — logging must never be
// able to break the page.

import { SITE } from './pages.js';

/** Honour Do Not Track and Global Privacy Control. */
const optedOut = () =>
  navigator.doNotTrack === '1' ||
  navigator.globalPrivacyControl === true ||
  window.doNotTrack === '1';

const envelope = payload => JSON.stringify({
  ...payload,
  token: SITE.searchLogToken || '',
  at: new Date().toISOString(),
  page: location.pathname.split('/').pop() || 'index.html',
});

const send = payload => {
  const url = SITE.searchLog;
  if (!url || optedOut()) return;

  const body = envelope({ type: 'search', ...payload });

  try {
    // sendBeacon survives the page being navigated away from — important,
    // because the most valuable log happens as the user clicks a result.
    if (navigator.sendBeacon) {
      navigator.sendBeacon(url, new Blob([body], { type: 'text/plain;charset=UTF-8' }));
      return;
    }
    fetch(url, { method: 'POST', mode: 'no-cors', keepalive: true, body });
  } catch { /* never let logging break the page */ }
};

/**
 * @param {string} query      what was typed
 * @param {number} results    how many pages matched
 * @param {string} [selected] slug the visitor actually opened, if any
 */
export const logSearch = (query, results, selected) => {
  const q = String(query || '').trim().slice(0, 120);
  if (q.length < 2) return;
  send({ query: q, results, selected: selected || '' });
};

/**
 * Contact-form submission. Unlike the search beacon this is a real submission,
 * so the visitor is told what happened.
 *
 * DELIVERY CANNOT BE CONFIRMED CLIENT-SIDE. Apps Script cannot set CORS
 * headers, so the response is opaque: a resolved fetch proves the request was
 * dispatched, not that the row was written. We therefore report success only
 * on dispatch, and always keep a mailto route visible next to the button so a
 * silent failure is never a dead end. (web.md D20)
 *
 * @returns {Promise<boolean>} false on a network-level failure or no endpoint
 */
export const submitContact = async fields => {
  const url = SITE.contactForm || SITE.searchLog;
  if (!url) return false;

  try {
    await fetch(url, {
      method: 'POST',
      mode: 'no-cors',
      keepalive: true,
      body: envelope({ type: 'contact', ...fields }),
    });
    return true;
  } catch {
    return false;
  }
};

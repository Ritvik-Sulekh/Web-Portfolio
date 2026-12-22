/**
 * Search-query logger for the portfolio site.
 * Paste into Extensions → Apps Script on a new Google Sheet, then deploy.
 *
 * SETUP
 *  1. New Google Sheet. Extensions → Apps Script. Replace Code.gs with this.
 *  2. Set SECRET below to any random string, or leave '' to skip the check.
 *  3. Run setup() once (grants permission and writes the header row).
 *  4. Deploy → New deployment → type: Web app
 *       Execute as:      Me
 *       Who has access:  Anyone            <-- required; the page is anonymous
 *  5. Copy the /exec URL into SITE.searchLog in universal/pages.js
 *     (and SITE.searchLogToken if you set a SECRET).
 *
 * SECURITY, PLAINLY
 *  "Anyone" means anyone. The URL and token ship inside client JavaScript, so
 *  both are public and anybody who views source can POST to this endpoint.
 *  You cannot fix that on a static site — a key that reaches the browser is a
 *  published key. Mitigations below are cost-raising, not access control:
 *    - the secret filters drive-by bots, not a determined person
 *    - rows are capped and truncated so the sheet cannot be flooded easily
 *    - the sheet holds no personal data and is safe to delete and recreate
 *  If the volume ever becomes a nuisance, redeploy with a new URL.
 *
 * PRIVACY
 *  Stores: timestamp, query text, result count, clicked page, source page.
 *  Does NOT store: IP address, cookies, user agent, or any identifier.
 *  Queries are free text — a visitor could type something identifying, so
 *  treat the sheet as personal data, keep it private, and delete it on a
 *  schedule. purgeOldRows() below does that.
 */

const SECRET       = '';    // must match SITE.searchLogToken ('' = no check)
const SEARCH_SHEET  = 'searches';
const CONTACT_SHEET = 'messages';
const NOTIFY_EMAIL  = '';   // set to get an email on each contact submission
const MAX_ROWS     = 5000;  // oldest rows dropped past this
const RETAIN_DAYS  = 90;    // purgeOldRows() deletes search rows older than this

function setup() {
  const s = getSheet_(SEARCH_SHEET);
  if (s.getLastRow() === 0) {
    s.appendRow(['Timestamp', 'Query', 'Results', 'Clicked', 'From page', 'Zero results']);
    s.setFrozenRows(1);
  }
  const c = getSheet_(CONTACT_SHEET);
  if (c.getLastRow() === 0) {
    c.appendRow(['Timestamp', 'Name', 'Email', 'Message', 'From page', 'Status']);
    c.setFrozenRows(1);
    c.setColumnWidth(4, 460);
  }
  return 'ready';
}

/** Single endpoint, routed on payload `type`. */
function doPost(e) {
  try {
    const raw = e && e.postData ? e.postData.contents : '';
    const d = JSON.parse(raw || '{}');

    if (SECRET && d.token !== SECRET) return ok_();       // silent drop

    if (d.type === 'contact') return handleContact_(d);
    return handleSearch_(d);
  } catch (err) {
    // Never surface an error to the page; the response is opaque anyway.
    return ok_();
  }
}

function handleSearch_(d) {
  const query = String(d.query || '').trim().slice(0, 120);
  if (query.length < 2) return ok_();

  const results = Number(d.results) || 0;

  getSheet_(SEARCH_SHEET).appendRow([
    d.at ? new Date(d.at) : new Date(),
    query,
    results,
    String(d.selected || '').slice(0, 60),
    String(d.page || '').slice(0, 60),
    results === 0 ? 'YES' : '',
  ]);

  trim_(SEARCH_SHEET);
  return ok_();
}

function handleContact_(d) {
  const name    = String(d.name || '').trim().slice(0, 80);
  const email   = String(d.email || '').trim().slice(0, 120);
  const message = String(d.message || '').trim().slice(0, 2000);

  // Server-side revalidation: client checks are a convenience, not a control.
  if (!name || !message) return ok_();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return ok_();

  getSheet_(CONTACT_SHEET).appendRow([
    d.at ? new Date(d.at) : new Date(),
    name, email, message,
    String(d.page || '').slice(0, 60),
    'New',
  ]);

  if (NOTIFY_EMAIL) {
    try {
      MailApp.sendEmail({
        to: NOTIFY_EMAIL,
        subject: 'Portfolio message from ' + name,
        replyTo: email,
        body: name + ' <' + email + '>\n\n' + message,
      });
    } catch (err) { /* quota exhausted — the row is still saved */ }
  }

  return ok_();
}

/** GET returns nothing useful — this endpoint is write-only by design. */
function doGet() {
  return ContentService.createTextOutput('ok');
}

function getSheet_(name) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  return ss.getSheetByName(name) || ss.insertSheet(name);
}

function ok_() {
  return ContentService.createTextOutput('ok');
}

/** Hard cap so a flood cannot grow a sheet without bound. */
function trim_(name) {
  const sheet = getSheet_(name);
  const excess = sheet.getLastRow() - 1 - MAX_ROWS;
  if (excess > 0) sheet.deleteRows(2, excess);
}

/** Retention for SEARCH rows only — real messages are never auto-deleted.
 *  Attach a daily time-driven trigger to this. */
function purgeOldRows() {
  const sheet = getSheet_(SEARCH_SHEET);
  const cutoff = new Date(Date.now() - RETAIN_DAYS * 864e5);
  const last = sheet.getLastRow();
  if (last < 2) return;

  const stamps = sheet.getRange(2, 1, last - 1, 1).getValues();
  let drop = 0;
  while (drop < stamps.length && new Date(stamps[drop][0]) < cutoff) drop++;
  if (drop > 0) sheet.deleteRows(2, drop);
}

/**
 * The actually useful report: what people searched for and did NOT find.
 * Those are the pages your site is missing. Run manually or on a trigger.
 */
function zeroResultReport() {
  const sheet = getSheet_(SEARCH_SHEET);
  const last = sheet.getLastRow();
  if (last < 2) return [];

  const rows = sheet.getRange(2, 2, last - 1, 2).getValues();   // Query, Results
  const counts = {};
  rows.forEach(function (r) {
    if (Number(r[1]) === 0) {
      const q = String(r[0]).toLowerCase();
      counts[q] = (counts[q] || 0) + 1;
    }
  });

  const ranked = Object.keys(counts)
    .map(function (q) { return [q, counts[q]]; })
    .sort(function (a, b) { return b[1] - a[1]; });

  Logger.log(ranked.slice(0, 25));
  return ranked;
}

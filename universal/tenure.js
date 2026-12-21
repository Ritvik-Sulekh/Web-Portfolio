// universal/tenure.js — the whole "how much total experience" math, shared by
// the build (for a no-JS fallback) and the client bundle (for the live value).
// Pure and DOM-free, so both sides compute the identical number.
//
// A span is { from: 'YYYY-MM', to?: 'YYYY-MM' }. `to` omitted = ongoing, so it
// runs to the current month. That is what makes the total dynamic: the page
// recomputes against the VIEWER's clock, not the build's, so an in-role figure
// grows month over month with no rebuild.
//
// Overlapping spans are MERGED before summing. Two internships held at the same
// time are two months of work, not four, so the total is honest rather than
// inflated by concurrency.

/** 'YYYY-MM' -> a whole-month index, so arithmetic is a plain subtraction. */
const MONTH = ym => {
  const [y, m] = ym.split('-');
  return +y * 12 + (+m - 1);
};

/** Sum the distinct months covered by `spans`, counting each month once. */
export function totalMonths(spans, now = new Date()) {
  const cur = now.getFullYear() * 12 + now.getMonth();  // this month's index
  const runs = spans
    .map(s => [MONTH(s.from), s.to ? MONTH(s.to) : cur])
    .map(([a, b]) => [a, Math.max(a, Math.min(b, cur))])  // clamp to [from, now]
    .sort((a, b) => a[0] - b[0]);

  let total = 0;
  let start = Infinity, end = -Infinity;
  for (const [a, b] of runs) {
    if (a > end + 1) {            // a gap (or adjacency) closes the run
      if (start <= end) total += end - start + 1;
      [start, end] = [a, b];
    } else {                       // overlap -> extend, don't double-count
      end = Math.max(end, b);
    }
  }
  if (start <= end) total += end - start + 1;
  return total;
}

/** 14 -> '1 year, 2 months'. Singular-aware and year-aware. */
export function formatMonths(n) {
  const y = Math.floor(n / 12), m = n % 12;
  if (y && m) return `${y} year${y > 1 ? 's' : ''}, ${m} month${m > 1 ? 's' : ''}`;
  if (y) return `${y} year${y > 1 ? 's' : ''}`;
  return `${m} month${m > 1 ? 's' : ''}`;
}

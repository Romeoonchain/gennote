// Single source of truth for note timestamps. App-wide convention:
// `note.timestamp` is always milliseconds since epoch. The storage layer is
// responsible for the seconds → ms conversion when reading from chain.

const SHORT_FMT = new Intl.DateTimeFormat(undefined, {
  month: 'short', day: 'numeric', year: 'numeric',
});
const LONG_FMT = new Intl.DateTimeFormat(undefined, {
  weekday: 'short', month: 'short', day: 'numeric', year: 'numeric',
  hour: 'numeric', minute: '2-digit',
});

export function formatShortDate(ts) {
  const ms = Number(ts);
  if (!Number.isFinite(ms) || ms <= 0) return '';
  return SHORT_FMT.format(new Date(ms));
}

export function formatLongDate(ts) {
  const ms = Number(ts);
  if (!Number.isFinite(ms) || ms <= 0) return '';
  return LONG_FMT.format(new Date(ms));
}

// "5 minutes ago", "yesterday", "Mar 12" — for cards.
export function formatRelative(ts) {
  const ms = Number(ts);
  if (!Number.isFinite(ms) || ms <= 0) return '';
  const diff = Date.now() - ms;
  const sec = Math.round(diff / 1000);
  if (sec < 60) return 'just now';
  const min = Math.round(sec / 60);
  if (min < 60) return `${min} minute${min === 1 ? '' : 's'} ago`;
  const hr = Math.round(min / 60);
  if (hr < 24) return `${hr} hour${hr === 1 ? '' : 's'} ago`;
  const day = Math.round(hr / 24);
  if (day === 1) return 'yesterday';
  if (day < 7) return `${day} days ago`;
  return formatShortDate(ms);
}

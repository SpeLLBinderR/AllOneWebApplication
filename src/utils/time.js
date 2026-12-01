export function formatActivityTime(ts, fallback = '—') {
  if (!ts) return fallback; // у старых событий времени нет — показываем как есть

  const diffMs = Date.now() - ts;
  const min = Math.floor(diffMs / 60000);

  if (min < 1) return 'Just now';
  if (min < 60) return `${min} min ago`;

  const now = new Date();
  const date = new Date(ts);
  const hhmm = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const dayMs = 24 * 60 * 60 * 1000;
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const startOfYesterday = startOfToday - dayMs;

  if (ts >= startOfToday) return `Today, ${hhmm}`;
  if (ts >= startOfYesterday) return `Yesterday, ${hhmm}`;

  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  return `${dd}.${mm}, ${hhmm}`;
}

// A small fixed-window limit per IP address, kept in memory for a few minutes and then forgotten.
// Accepted limit: memory is per server instance, so a busy bot hitting several instances gets a few
// more tries. The Vercel Firewall rule on /api/submit (one free rule on Hobby) is the real gate.

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MAX_KEYS = 5000;

const hits = new Map<string, number[]>();

/** Records one attempt. Returns 0 when allowed, or the seconds to wait when over the limit. */
export function rateLimit(key: string, now = Date.now()): number {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return Math.ceil((recent[0]! + WINDOW_MS - now) / 1000);
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > MAX_KEYS) {
    // Forget the oldest entries first (a Map keeps insertion order).
    for (const k of hits.keys()) {
      hits.delete(k);
      if (hits.size <= MAX_KEYS / 2) break;
    }
  }
  return 0;
}

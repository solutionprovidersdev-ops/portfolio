/**
 * Best-effort, in-memory submission throttle.
 *
 * Honest about what this is: the counter lives in one server instance's
 * memory, so it resets on deploy and does not coordinate across instances.
 * It stops casual form-mashing, not a determined spammer.
 *
 * On Cloudflare Workers it is weaker still. Requests are spread over many
 * short-lived isolates that share nothing, so a given visitor may well land on
 * a fresh one with an empty counter. Treat it as a speed bump, not a limit.
 * If the form attracts real abuse, move the counter into Workers KV or a
 * Durable Object (which is the only option here with real cross-request
 * state), or put Cloudflare Turnstile in front of the action.
 */

const WINDOW_MS = 60 * 60 * 1000; // 1 hour
const MAX_PER_WINDOW = 5;

const hits = new Map<string, number[]>();

export function tooManyAttempts(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);

  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return true;
  }

  recent.push(now);
  hits.set(key, recent);

  // Keep the map from growing without bound on a long-lived instance.
  if (hits.size > 5_000) {
    for (const [k, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
    }
  }

  return false;
}

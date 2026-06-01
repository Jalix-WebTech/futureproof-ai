/**
 * File: src/lib/rateLimiter.ts
 * Responsibility: Lightweight client-side rate-limit guard for demo actions.
 * Dependencies: Browser memory only.
 * Business logic: Prevents repeated expensive AI-like actions in the MVP user experience.
 * Potential improvements: Enforce true rate limits in Vercel middleware, Firebase App Check, or an API gateway.
 */
type Bucket = {
  count: number;
  resetAt: number;
};

const buckets = new Map<string, Bucket>();

export function checkRateLimit(key: string, limit = 5, windowMs = 60_000): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const current = buckets.get(key);

  if (!current || current.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (current.count >= limit) {
    return { allowed: false, retryAfterSeconds: Math.ceil((current.resetAt - now) / 1000) };
  }

  current.count += 1;
  buckets.set(key, current);
  return { allowed: true, retryAfterSeconds: 0 };
}
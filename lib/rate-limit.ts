/**
 * Rate limiting for the chat endpoint.
 *
 * Everything lives here so there is one place to reason about abuse, and one
 * place to swap in a shared store later.
 *
 * IMPORTANT — this is in-memory and therefore best-effort. Vercel runs the
 * route in ephemeral instances and may run several at once, so a determined
 * caller can get more through than the per-IP numbers suggest. It is sized to
 * stop casual hammering and accidental loops, which is what a portfolio
 * actually faces. The daily budget below is the real protection for the
 * Gemini free tier: it is a hard stop, not a smoothing window.
 *
 * If this ever needs to be exact, replace the two Maps with Vercel KV or
 * Upstash Redis — the exported surface would not change.
 */

/** Requests allowed per IP inside the rolling window. */
const PER_IP_LIMIT = 8;
const WINDOW_MS = 60_000;

/** Hard ceiling across all callers per UTC day, protecting the free tier. */
const DAILY_BUDGET = 300;

/** Conversation turns accepted in one request, to bound prompt size. */
export const MAX_MESSAGES = 12;
export const MAX_CHARS = 800;

type Hit = { count: number; resetAt: number };

const perIp = new Map<string, Hit>();
let daily: Hit = { count: 0, resetAt: endOfUtcDay() };

function endOfUtcDay(): number {
  const d = new Date();
  d.setUTCHours(24, 0, 0, 0);
  return d.getTime();
}

/** Drops expired entries so the map cannot grow without bound. */
function sweep(now: number) {
  if (perIp.size < 500) return;
  perIp.forEach((hit, key) => {
    if (hit.resetAt <= now) perIp.delete(key);
  });
}

export type RateResult =
  | { ok: true; remaining: number }
  | { ok: false; reason: "ip" | "daily"; retryAfter: number };

export function checkRateLimit(ip: string): RateResult {
  const now = Date.now();
  sweep(now);

  if (now >= daily.resetAt) daily = { count: 0, resetAt: endOfUtcDay() };
  if (daily.count >= DAILY_BUDGET) {
    return {
      ok: false,
      reason: "daily",
      retryAfter: Math.ceil((daily.resetAt - now) / 1000),
    };
  }

  const hit = perIp.get(ip);
  if (!hit || now >= hit.resetAt) {
    perIp.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    daily.count += 1;
    return { ok: true, remaining: PER_IP_LIMIT - 1 };
  }

  if (hit.count >= PER_IP_LIMIT) {
    return {
      ok: false,
      reason: "ip",
      retryAfter: Math.ceil((hit.resetAt - now) / 1000),
    };
  }

  hit.count += 1;
  daily.count += 1;
  return { ok: true, remaining: PER_IP_LIMIT - hit.count };
}

/** Best available client address behind Vercel's proxy. */
export function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

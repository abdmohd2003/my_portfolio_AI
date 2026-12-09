type RateLimitRecord = { count: number; resetAt: number };

/**
 * Fixed-window rate limiter keyed by client IP.
 * Stale entries are pruned so the map cannot grow without limit.
 */
export function createRateLimiter(limit: number, windowMs = 60_000) {
  const records = new Map<string, RateLimitRecord>();

  function prune(now: number) {
    for (const [key, record] of records) {
      if (record.resetAt < now) {
        records.delete(key);
      }
    }
  }

  return function checkRateLimit(key: string) {
    const now = Date.now();

    if (records.size > 1000) {
      prune(now);
    }

    const record = records.get(key);

    if (!record || record.resetAt < now) {
      records.set(key, { count: 1, resetAt: now + windowMs });
      return true;
    }

    if (record.count >= limit) {
      return false;
    }

    record.count += 1;
    return true;
  };
}

export function getClientIp(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for") || "local";
  return forwardedFor.split(",")[0]?.trim() || "local";
}

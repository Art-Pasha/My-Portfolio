interface AttemptRecord {
  count: number;
  resetAt: number;
}

const DEFAULT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const DEFAULT_MAX_ATTEMPTS = 5;

export class LoginRateLimiter {
  private readonly store = new Map<string, AttemptRecord>();

  constructor(
    private readonly maxAttempts: number = DEFAULT_MAX_ATTEMPTS,
    private readonly windowMs: number = DEFAULT_WINDOW_MS
  ) {}

  check(key: string, now: number = Date.now()): {
    allowed: boolean;
    retryAfterSeconds: number;
  } {
    const entry = this.store.get(key);
    if (!entry || entry.resetAt <= now) {
      if (entry) this.store.delete(key);
      return { allowed: true, retryAfterSeconds: 0 };
    }
    if (entry.count >= this.maxAttempts) {
      const retryAfterSeconds = Math.max(
        1,
        Math.ceil((entry.resetAt - now) / 1000)
      );
      return { allowed: false, retryAfterSeconds };
    }
    return { allowed: true, retryAfterSeconds: 0 };
  }

  recordFailure(key: string, now: number = Date.now()): void {
    const entry = this.store.get(key);
    if (!entry || entry.resetAt <= now) {
      this.store.set(key, { count: 1, resetAt: now + this.windowMs });
      return;
    }
    entry.count += 1;
  }

  reset(key: string): void {
    this.store.delete(key);
  }
}

export const ownerLoginLimiter = new LoginRateLimiter();

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  return realIp || "local";
}

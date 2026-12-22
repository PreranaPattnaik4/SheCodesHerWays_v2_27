interface RateBucket {
  timestamps: number[];
}

const buckets = new Map<string, RateBucket>();
const MAX_REQUESTS_PER_WINDOW = 5;
const WINDOW_MS = 10 * 60 * 1000;
const MIN_INTERVAL_MS = 10 * 1000;

export interface RateLimitResult {
  allowed: boolean;
  retryAfterSeconds: number;
}

export function checkSubmissionRateLimit(clientKey: string): RateLimitResult {
  const now = Date.now();
  const key = clientKey || 'unknown';
  const bucket = buckets.get(key) || { timestamps: [] };

  bucket.timestamps = bucket.timestamps.filter((t) => now - t < WINDOW_MS);

  if (buckets.size > 1000) {
    for (const [k, v] of buckets.entries()) {
      const fresh = v.timestamps.filter((t) => now - t < WINDOW_MS);
      if (fresh.length === 0) buckets.delete(k);
      else v.timestamps = fresh;
    }
  }

  const lastTimestamp = bucket.timestamps[bucket.timestamps.length - 1];
  if (lastTimestamp && now - lastTimestamp < MIN_INTERVAL_MS) {
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil((MIN_INTERVAL_MS - (now - lastTimestamp)) / 1000),
    };
  }

  if (bucket.timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    const oldest = bucket.timestamps[0];
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((WINDOW_MS - (now - oldest)) / 1000)),
    };
  }

  bucket.timestamps.push(now);
  buckets.set(key, bucket);
  return { allowed: true, retryAfterSeconds: 0 };
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  const realIp = request.headers.get('x-real-ip');
  if (realIp) return realIp.trim();
  return 'local-client';
}

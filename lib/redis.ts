import { Redis } from '@upstash/redis';

/**
 * Lazily-created Upstash Redis client. Returns `null` when the
 * required environment variables are not configured, so callers can
 * fall back to static data instead of crashing.
 */
let cached: Redis | null | undefined;

export function getRedis(): Redis | null {
  if (cached !== undefined) {
    return cached;
  }

  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  cached = url && token ? new Redis({ url, token }) : null;
  return cached;
}

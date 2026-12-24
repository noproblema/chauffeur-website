import { Redis } from '@upstash/redis';

/**
 * Lazily-created Upstash Redis client. Returns `null` when the
 * required environment variables are not configured, so callers can
 * fall back to static data instead of crashing.
 */
let cached: Redis | null = null;

export function getRedis(): Redis | null {
  if (cached) {
    return cached;
  }

  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!url || !token) {
    return null;
  }

  try {
    cached = new Redis({ url, token });
    return cached;
  } catch (error) {
    console.error('Failed to create Upstash Redis client:', error);
    return null;
  }
}

import { getRedis } from './redis';
import {
  staticServices,
  type ServicesData,
  type FixedRoute,
  type Tour,
  type ShuttleRoute,
} from './services';

export const SERVICES_REDIS_KEY = 'services';

/** Merge a partially-populated Redis payload over the static defaults. */
export function normalizeServices(data: unknown): ServicesData {
  if (!data || typeof data !== 'object') {
    return staticServices;
  }

  const partial = data as Partial<ServicesData>;

  return {
    fixedRoutes: Array.isArray(partial.fixedRoutes)
      ? (partial.fixedRoutes as FixedRoute[])
      : staticServices.fixedRoutes,
    tours: Array.isArray(partial.tours)
      ? (partial.tours as Tour[])
      : staticServices.tours,
    shuttleRoutes: Array.isArray(partial.shuttleRoutes)
      ? (partial.shuttleRoutes as ShuttleRoute[])
      : staticServices.shuttleRoutes,
    charterRate:
      partial.charterRate && typeof partial.charterRate === 'object'
        ? (partial.charterRate as ServicesData['charterRate'])
        : staticServices.charterRate,
  };
}

/**
 * Reads services from Redis, falling back to the bundled static data
 * whenever Redis is unconfigured or unreachable.
 */
export async function getServices(): Promise<ServicesData> {
  const redis = getRedis();
  if (!redis) {
    return staticServices;
  }

  try {
    const data = await redis.get<Partial<ServicesData>>(SERVICES_REDIS_KEY);
    return normalizeServices(data);
  } catch (error) {
    console.error('Failed to fetch services from Redis:', error);
    return staticServices;
  }
}

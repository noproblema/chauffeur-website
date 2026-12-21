import { getRedis } from './redis';
import {
  charterRate as staticCharterRate,
  fixedRoutes as staticFixedRoutes,
  shuttleRoutes as staticShuttleRoutes,
  tours as staticTours,
  type CharterRate,
  type FixedRoute,
  type ShuttleRoute,
  type Tour,
} from './services';

export const SERVICES_REDIS_KEY = 'services';

export type ServicesData = {
  fixedRoutes: FixedRoute[];
  tours: Tour[];
  shuttleRoutes: ShuttleRoute[];
  charterRate: CharterRate;
};

/** Static data bundled with the repo, used when Redis is unavailable. */
export const staticServices: ServicesData = {
  fixedRoutes: staticFixedRoutes,
  tours: staticTours,
  shuttleRoutes: staticShuttleRoutes,
  charterRate: staticCharterRate,
};

const isValidArray = (value: unknown): value is Array<unknown> =>
  Array.isArray(value);

/** Merge a partially-populated Redis payload over the static defaults. */
export function normalizeServices(data: unknown): ServicesData {
  if (!data || typeof data !== 'object') {
    return staticServices;
  }

  const partial = data as Partial<ServicesData>;

  return {
    fixedRoutes: isValidArray(partial.fixedRoutes)
      ? (partial.fixedRoutes as FixedRoute[])
      : staticServices.fixedRoutes,
    tours: isValidArray(partial.tours)
      ? (partial.tours as Tour[])
      : staticServices.tours,
    shuttleRoutes: isValidArray(partial.shuttleRoutes)
      ? (partial.shuttleRoutes as ShuttleRoute[])
      : staticServices.shuttleRoutes,
    charterRate:
      partial.charterRate && typeof partial.charterRate === 'object'
        ? partial.charterRate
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

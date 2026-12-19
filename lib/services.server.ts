import { Redis } from '@upstash/redis';
import {
  charterRate as staticCharterRate,
  fixedRoutes as staticFixedRoutes,
  shuttleRoutes as staticShuttleRoutes,
  tours as staticTours,
} from './services';

const redis =
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
    ? new Redis({
        url: process.env.UPSTASH_REDIS_REST_URL,
        token: process.env.UPSTASH_REDIS_REST_TOKEN,
      })
    : null;

type ServicesData = {
  fixedRoutes: typeof staticFixedRoutes;
  tours: typeof staticTours;
  shuttleRoutes: typeof staticShuttleRoutes;
  charterRate: typeof staticCharterRate;
};

export async function getServices(): Promise<ServicesData> {
  if (!redis) {
    return {
      fixedRoutes: staticFixedRoutes,
      tours: staticTours,
      shuttleRoutes: staticShuttleRoutes,
      charterRate: staticCharterRate,
    };
  }

  try {
    const data = await redis.get<Partial<ServicesData>>('services');

    if (data) {
      return {
        fixedRoutes: Array.isArray(data.fixedRoutes)
          ? data.fixedRoutes
          : staticFixedRoutes,
        tours: Array.isArray(data.tours) ? data.tours : staticTours,
        shuttleRoutes: Array.isArray(data.shuttleRoutes)
          ? data.shuttleRoutes
          : staticShuttleRoutes,
        charterRate:
          data.charterRate && typeof data.charterRate === 'object'
            ? (data.charterRate as typeof staticCharterRate)
            : staticCharterRate,
      };
    }
  } catch (error) {
    console.error('Failed to fetch services from Redis:', error);
  }

  return {
    fixedRoutes: staticFixedRoutes,
    tours: staticTours,
    shuttleRoutes: staticShuttleRoutes,
    charterRate: staticCharterRate,
  };
}

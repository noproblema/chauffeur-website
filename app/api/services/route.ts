import { Redis } from '@upstash/redis';
import { NextResponse } from 'next/server';
import {
  charterRate as fallbackCharterRate,
  fixedRoutes as fallbackFixedRoutes,
  shuttleRoutes as fallbackShuttleRoutes,
  tours as fallbackTours,
} from '@/lib/services';

const redis =
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
    ? new Redis({
        url: process.env.UPSTASH_REDIS_REST_URL,
        token: process.env.UPSTASH_REDIS_REST_TOKEN,
      })
    : null;

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

export async function GET() {
  if (!redis) {
    return NextResponse.json({
      fixedRoutes: fallbackFixedRoutes,
      tours: fallbackTours,
      shuttleRoutes: fallbackShuttleRoutes,
      charterRate: fallbackCharterRate,
    });
  }

  try {
    const data = (await redis.get('services')) || {
      fixedRoutes: fallbackFixedRoutes,
      tours: fallbackTours,
      shuttleRoutes: fallbackShuttleRoutes,
      charterRate: fallbackCharterRate,
    };

    return NextResponse.json(data);
  } catch (error) {
    console.error('Redis GET error:', error);
    return NextResponse.json(
      {
        fixedRoutes: fallbackFixedRoutes,
        tours: fallbackTours,
        shuttleRoutes: fallbackShuttleRoutes,
        charterRate: fallbackCharterRate,
      },
      { status: 200 }
    );
  }
}

export async function POST(request: Request) {
  const authHeader = request.headers.get('Authorization');

  if (!ADMIN_PASSWORD) {
    return NextResponse.json(
      { success: false, message: 'Admin password not configured.' },
      { status: 500 }
    );
  }

  if (!authHeader || authHeader !== `Basic ${ADMIN_PASSWORD}`) {
    return NextResponse.json(
      { success: false, message: 'Unauthorized.' },
      { status: 401 }
    );
  }

  if (!redis) {
    return NextResponse.json(
      { success: false, message: 'Redis not configured.' },
      { status: 500 }
    );
  }

  try {
    const body = await request.json();

    await redis.set('services', body);

    const deployHook = process.env.VERCEL_DEPLOY_HOOK;
    if (deployHook) {
      try {
        await fetch(deployHook, { method: 'POST' });
      } catch (deployError) {
        console.error('Failed to trigger Vercel deploy hook:', deployError);
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Redis POST error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to save services.' },
      { status: 500 }
    );
  }
}

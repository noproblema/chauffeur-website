import { NextResponse } from 'next/server';
import { checkAdminAuth } from '@/lib/admin-auth';
import {
  getServices,
  normalizeServices,
  SERVICES_REDIS_KEY,
} from '@/lib/services.server';
import { getRedis } from '@/lib/redis';

export async function GET(request: Request) {
  const authError = checkAdminAuth(request);
  if (authError) return authError;

  const services = await getServices();
  return NextResponse.json(services);
}

export async function POST(request: Request) {
  const authError = checkAdminAuth(request);
  if (authError) return authError;

  const redis = getRedis();
  if (!redis) {
    return NextResponse.json(
      { success: false, message: 'Redis not configured.' },
      { status: 500 }
    );
  }

  try {
    const body = await request.json();
    await redis.set(SERVICES_REDIS_KEY, normalizeServices(body));
  } catch (error) {
    console.error('Redis POST error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to save services.' },
      { status: 500 }
    );
  }

  const deployHook = process.env.VERCEL_DEPLOY_HOOK;
  if (deployHook) {
    try {
      await fetch(deployHook, { method: 'POST' });
    } catch (deployError) {
      console.error('Failed to trigger Vercel deploy hook:', deployError);
    }
  }

  return NextResponse.json({ success: true });
}

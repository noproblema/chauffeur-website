import { NextResponse } from 'next/server';
import {
  getServices,
  normalizeServices,
  SERVICES_REDIS_KEY,
} from '@/lib/services.server';
import { getRedis } from '@/lib/redis';

function unauthorized(message: string, status: number) {
  return NextResponse.json({ success: false, message }, { status });
}

/** Returns an error response when admin access is denied, otherwise `null`. */
function checkAdminAuth(request: Request): NextResponse | null {
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminPassword) {
    return unauthorized('Admin password not configured.', 500);
  }

  const authHeader = request.headers.get('Authorization');
  if (authHeader !== `Basic ${adminPassword}`) {
    return unauthorized('Unauthorized.', 401);
  }

  return null;
}

export async function GET() {
  // Single source of truth for reading + normalizing services data.
  const services = await getServices();
  return NextResponse.json(services);
}

export async function POST(request: Request) {
  const authError = checkAdminAuth(request);
  if (authError) {
    return authError;
  }

  const redis = getRedis();
  if (!redis) {
    return unauthorized('Redis not configured.', 500);
  }

  try {
    const body = await request.json();
    await redis.set(SERVICES_REDIS_KEY, normalizeServices(body));
  } catch (error) {
    console.error('Redis POST error:', error);
    return unauthorized('Failed to save services.', 500);
  }

  // Best-effort rebuild trigger; failures here must not fail the save.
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

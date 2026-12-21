import { NextResponse } from 'next/server';
import { checkAdminAuth } from '@/lib/admin-auth';
import { getBookings } from '@/lib/bookings.server';

export async function GET(request: Request) {
  const authError = checkAdminAuth(request);
  if (authError) return authError;

  const bookings = await getBookings();
  return NextResponse.json({ success: true, bookings });
}

import { NextResponse } from 'next/server';
import { checkAdminAuth } from '@/lib/admin-auth';
import { deleteBookings, getBookings } from '@/lib/bookings.server';

export async function GET(request: Request) {
  const authError = checkAdminAuth(request);
  if (authError) return authError;

  const bookings = await getBookings();
  return NextResponse.json({ success: true, bookings });
}

export async function DELETE(request: Request) {
  const authError = checkAdminAuth(request);
  if (authError) return authError;

  try {
    const body = (await request.json()) as { references?: string[] };
    const references = Array.isArray(body?.references) ? body.references : [];
    await deleteBookings(references);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('DELETE /api/bookings error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to delete bookings.' },
      { status: 500 }
    );
  }
}

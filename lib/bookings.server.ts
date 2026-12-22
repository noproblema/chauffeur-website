import { BookingFormData } from './booking';
import { getRedis } from './redis';

export type BookingRecord = BookingFormData & {
  reference: string;
  submittedAt: string;
};

export async function storeBooking(
  data: BookingFormData,
  reference: string
): Promise<void> {
  const redis = getRedis();
  if (!redis) return;

  const record: BookingRecord = {
    ...data,
    reference,
    submittedAt: new Date().toISOString(),
  };

  try {
    await redis.lpush('bookings', JSON.stringify(record));
  } catch (error) {
    console.error('Failed to store booking in Redis:', error);
  }
}

export async function getBookings(): Promise<BookingRecord[]> {
  const redis = getRedis();
  if (!redis) return [];

  try {
    const items = await redis.lrange('bookings', 0, -1);
    return items
      .map((item) => {
        const record = typeof item === 'string' ? (JSON.parse(item) as BookingRecord) : (item as BookingRecord);
        return record;
      })
      .filter((item): item is BookingRecord => item !== null && typeof item === 'object')
      .sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());
  } catch (error) {
    console.error('Failed to fetch bookings from Redis:', error);
    return [];
  }
}

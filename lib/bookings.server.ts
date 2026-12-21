import { Redis } from '@upstash/redis';
import { BookingFormData } from './booking';

export type BookingRecord = BookingFormData & {
  reference: string;
  submittedAt: string;
};

const redis =
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
    ? new Redis({
        url: process.env.UPSTASH_REDIS_REST_URL,
        token: process.env.UPSTASH_REDIS_REST_TOKEN,
      })
    : null;

export async function storeBooking(
  data: BookingFormData,
  reference: string
): Promise<void> {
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
  if (!redis) return [];

  try {
    const items = await redis.lrange('bookings', 0, -1);
    return items
      .map((item) => {
        try {
          return JSON.parse(item) as BookingRecord;
        } catch {
          return null;
        }
      })
      .filter((item): item is BookingRecord => item !== null)
      .sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());
  } catch (error) {
    console.error('Failed to fetch bookings from Redis:', error);
    return [];
  }
}

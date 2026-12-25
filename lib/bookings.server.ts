import { BookingFormData } from './booking';
import { getRedis } from './redis';

export type BookingRecord = BookingFormData & {
  reference: string;
  submittedAt: string;
  receivedAt: string;
};

export async function storeBooking(
  data: BookingFormData,
  reference: string
): Promise<void> {
  const redis = getRedis();
  if (!redis) return;

  const receivedAt = new Date().toISOString();
  const record: BookingRecord = {
    ...data,
    reference,
    submittedAt: receivedAt,
    receivedAt,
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
        const record =
          typeof item === 'string'
            ? (JSON.parse(item) as BookingRecord)
            : (item as BookingRecord);
        return record;
      })
      .filter((item): item is BookingRecord => item !== null && typeof item === 'object')
      .sort((a, b) => new Date(b.receivedAt || b.submittedAt).getTime() - new Date(a.receivedAt || a.submittedAt).getTime());
  } catch (error) {
    console.error('Failed to fetch bookings from Redis:', error);
    return [];
  }
}

export async function deleteBookings(references: string[]): Promise<void> {
  const redis = getRedis();
  if (!redis || references.length === 0) return;

  try {
    const all = await getBookings();
    const remaining = all.filter((b) => !references.includes(b.reference));
    await redis.del('bookings');

    if (remaining.length > 0) {
      const pipeline = redis.pipeline();
      for (const record of remaining) {
        pipeline.rpush('bookings', JSON.stringify(record));
      }
      await pipeline.exec();
    }
  } catch (error) {
    console.error('Failed to delete bookings:', error);
  }
}

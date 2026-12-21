'use server';

import {
  BookingFormData,
  BookingResult,
  validateBooking,
} from '@/lib/booking';
import { getLocaleMessages, getMessageSection } from '@/lib/messages';
import { storeBooking } from '@/lib/bookings.server';

export async function submitBooking(
  data: BookingFormData,
  locale: 'en' | 'pt' = 'en'
): Promise<BookingResult> {
  const messages = await getLocaleMessages(locale);
  const bookingMessages = getMessageSection(messages, 'booking');

  const result = await validateBooking(data, locale);

  if (!result.success) {
    return result;
  }

  const endpoint = process.env.FORMSPREE_ENDPOINT;

  if (endpoint) {
    // Only forward the fields the form handler actually needs.
    const payload = {
      ...data,
      reference: result.reference,
      _replyto: data.email,
      _subject: `Booking request ${result.reference}`,
    };

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return {
        success: false,
        message:
          bookingMessages.error ||
          'We could not submit your request right now.',
      };
    }
  }

  await storeBooking(data, result.reference!);

  return {
    success: true,
    message: bookingMessages.success || 'Thank you! Your booking request has been received.',
    reference: result.reference,
  };
}

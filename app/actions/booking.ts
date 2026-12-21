'use server';

import { BookingFormData, BookingResult, validateBooking } from '@/lib/booking';
import { storeBooking } from '@/lib/bookings.server';

export async function submitBooking(
  data: BookingFormData,
  locale: 'en' | 'pt' = 'en'
): Promise<BookingResult> {
  const messages = (await import(`@/messages/${locale}.json`)).default as Record<string, unknown>;
  const bookingMessages = (messages.booking as Record<string, string>) || {};

  const result = await validateBooking(data, locale);

  if (!result.success) {
    return result;
  }

  const endpoint = process.env.FORMSPREE_ENDPOINT;

  if (endpoint) {
    const formData = {
      serviceType: data.serviceType,
      routeId: data.routeId,
      tourId: data.tourId,
      shuttleRouteId: data.shuttleRouteId,
      hourlyHours: data.hourlyHours,
      pickupLocation: data.pickupLocation,
      dropoffLocation: data.dropoffLocation,
      dateTime: data.dateTime,
      passengers: data.passengers,
      name: data.name,
      email: data.email,
      phone: data.phone,
      notes: data.notes,
      reference: result.reference,
      _replyto: data.email,
      _subject: `Booking request ${result.reference}`,
    };

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(formData),
    });

    if (!response.ok) {
      return {
        success: false,
        message: bookingMessages.error || 'We could not submit your request right now.',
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

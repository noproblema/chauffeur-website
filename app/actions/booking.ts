'use server';

import { BookingFormData, BookingResult, validateBooking } from '@/lib/booking';

export async function submitBooking(data: BookingFormData): Promise<BookingResult> {
  const result = validateBooking(data);

  if (!result.success) {
    return result;
  }

  const endpoint = process.env.FORMSPREE_ENDPOINT;

  if (endpoint) {
    const formData = {
      serviceType: data.serviceType,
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
        message: 'We could not submit your request right now. Please try again or contact us directly.',
      };
    }
  }

  return {
    success: true,
    message: 'Thank you! Your booking request has been received and we will contact you shortly to confirm.',
    reference: result.reference,
  };
}

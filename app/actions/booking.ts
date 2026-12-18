'use server';

import { BookingFormData, BookingResult, validateBooking } from '@/lib/booking';

export async function submitBooking(data: BookingFormData): Promise<BookingResult> {
  // In a production environment, you can integrate an email provider such as Resend or SendGrid
  // here to send the booking details to the dispatch team. Example:
  //
  // import { Resend } from 'resend';
  // const resend = new Resend(process.env.RESEND_API_KEY);
  // await resend.emails.send({ ... });
  //
  // For now, the action validates the request and returns a booking reference.

  const result = validateBooking(data);

  if (!result.success) {
    return result;
  }

  console.log('Booking received:', { reference: result.reference, data });

  return {
    success: true,
    message: 'Thank you! Your booking request has been received and we will contact you shortly to confirm.',
    reference: result.reference,
  };
}

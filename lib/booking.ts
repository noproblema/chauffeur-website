import { getLocaleMessages, getMessageSection } from './messages';

export type ServiceType = 'transfer' | 'hourly' | 'tour' | 'shuttle';

export type BookingFormData = {
  serviceType: ServiceType;
  pickupLocation: string;
  dropoffLocation: string;
  dateTime: string;
  passengers: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
  routeId?: string;
  tourId?: string;
  shuttleRouteId?: string;
  hourlyHours?: string;
};

export type BookingResult = {
  success: boolean;
  message: string;
  reference?: string;
  errors?: Partial<Record<keyof BookingFormData, string>>;
};

export const passengerOptions = [
  '1–3 (Sedan)',
  '4–6 (SUV)',
  '7–14 (Van)',
  '15+ (Coach)',
];

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function validateBooking(
  data: BookingFormData,
  locale: 'en' | 'pt' = 'en'
): Promise<BookingResult> {
  const messages = await getLocaleMessages(locale);
  const errorMessages = getMessageSection(messages, 'booking', 'errors');
  const bookingRoot = getMessageSection(messages, 'booking');
  const errors: Partial<Record<keyof BookingFormData, string>> = {};

  if (!data.serviceType) {
    errors.serviceType = errorMessages.serviceType;
  }

  if (!data.dateTime) {
    errors.dateTime = errorMessages.dateTime;
  } else {
    const selected = new Date(data.dateTime);
    const now = new Date();
    if (selected < now) {
      errors.dateTime = errorMessages.dateTime;
    }
  }

  if (!data.passengers) {
    errors.passengers = errorMessages.passengers;
  }

  if (!data.name.trim() || data.name.trim().length < 2) {
    errors.name = errorMessages.name;
  }

  if (!data.email.trim() || !emailRegex.test(data.email)) {
    errors.email = errorMessages.email;
  }

  if (!data.phone.trim() || data.phone.trim().length < 8) {
    errors.phone = errorMessages.phone;
  }

  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      message: bookingRoot.error || 'Please fix the errors below.',
      errors,
    };
  }

  const reference = `NFL-${Date.now().toString(36).toUpperCase()}`;

  return {
    success: true,
    message: bookingRoot.success || 'Booking request received. We will contact you shortly to confirm.',
    reference,
  };
}

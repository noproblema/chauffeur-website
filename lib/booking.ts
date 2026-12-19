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
};

export type BookingResult = {
  success: boolean;
  message: string;
  reference?: string;
  errors?: Partial<Record<keyof BookingFormData, string>>;
};

export const passengerOptions = [
  '1-3 (Sedan)',
  '4-6 (SUV)',
  '7-14 (Van)',
  '15+ (Coach)',
];

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function validateBooking(
  data: BookingFormData,
  locale: 'en' | 'pt' = 'en'
): Promise<BookingResult> {
  const messages = (await import(`@/messages/${locale}.json`)).default as Record<string, unknown>;
  const bookingMessages = ((messages.booking as Record<string, unknown>)?.errors as Record<string, string>) || {};
  const bookingRoot = (messages.booking as Record<string, string>) || {};
  const errors: Partial<Record<keyof BookingFormData, string>> = {};

  if (!data.serviceType) {
    errors.serviceType = bookingMessages.serviceType;
  }

  if (!data.pickupLocation.trim() || data.pickupLocation.trim().length < 2) {
    errors.pickupLocation = bookingMessages.pickupLocation;
  }

  if ((data.serviceType === 'transfer' || data.serviceType === 'tour') && !data.dropoffLocation.trim()) {
    errors.dropoffLocation = bookingMessages.dropoffLocation;
  }

  if (!data.dateTime) {
    errors.dateTime = bookingMessages.dateTime;
  } else {
    const selected = new Date(data.dateTime);
    const now = new Date();
    if (selected < now) {
      errors.dateTime = bookingMessages.dateTime;
    }
  }

  if (!data.passengers) {
    errors.passengers = bookingMessages.passengers;
  }

  if (!data.name.trim() || data.name.trim().length < 2) {
    errors.name = bookingMessages.name;
  }

  if (!data.email.trim() || !emailRegex.test(data.email)) {
    errors.email = bookingMessages.email;
  }

  if (!data.phone.trim() || data.phone.trim().length < 8) {
    errors.phone = bookingMessages.phone;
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

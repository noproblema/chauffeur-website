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

export function validateBooking(data: BookingFormData): BookingResult {
  const errors: Partial<Record<keyof BookingFormData, string>> = {};

  if (!data.serviceType) {
    errors.serviceType = 'Please select a service type.';
  }

  if (!data.pickupLocation.trim() || data.pickupLocation.trim().length < 2) {
    errors.pickupLocation = 'Pickup location is required.';
  }

  if ((data.serviceType === 'transfer' || data.serviceType === 'tour') && !data.dropoffLocation.trim()) {
    errors.dropoffLocation = 'Drop-off location is required for this service.';
  }

  if (!data.dateTime) {
    errors.dateTime = 'Please select a date and time.';
  } else {
    const selected = new Date(data.dateTime);
    const now = new Date();
    if (selected < now) {
      errors.dateTime = 'Please choose a future date and time.';
    }
  }

  if (!data.passengers) {
    errors.passengers = 'Please select the number of passengers.';
  }

  if (!data.name.trim() || data.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  if (!data.email.trim() || !emailRegex.test(data.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!data.phone.trim() || data.phone.trim().length < 8) {
    errors.phone = 'Please enter a valid phone number.';
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, message: 'Please fix the errors below.', errors };
  }

  const reference = `NFL-${Date.now().toString(36).toUpperCase()}`;

  return {
    success: true,
    message: 'Booking request received. We will contact you shortly to confirm.',
    reference,
  };
}

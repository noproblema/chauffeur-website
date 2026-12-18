export const businessName = 'No Food for Lazy Man';

export const contact = {
  phone: '+258 84 123 4567',
  email: 'info@nofodlzy.co.mz',
  address: 'Av. Julius Nyerere, Maputo, Mozambique',
};

export type Service = {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
};

export const services: Service[] = [
  {
    slug: 'transfers',
    title: 'Airport Transfers',
    shortDescription: 'Seamless pickups from Maputo, Vilankulu, and Pemba airports.',
    fullDescription:
      'Start or end your journey with a stress-free airport transfer. Our professional drivers track your flight and greet you on arrival, ensuring a smooth ride to your destination.',
    features: ['Flight tracking', 'Meet & greet', 'Luggage assistance', '24/7 availability'],
  },
  {
    slug: 'tours',
    title: 'Reliable Tours',
    shortDescription: 'Private guided tours to historical sites and natural wonders.',
    fullDescription:
      'Discover Mozambique with a knowledgeable local driver. From Maputo\'s vibrant streets to the pristine beaches of Bazaruto, we craft unforgettable tour experiences.',
    features: ['Custom itineraries', 'Local insights', 'Comfortable 4x4 transport', 'Flexible scheduling'],
  },
  {
    slug: 'shuttles',
    title: 'Shuttle Services',
    shortDescription: 'Reliable group logistics for corporate events, weddings, and large-scale conferences.',
    fullDescription:
      'Move groups of any size safely and on schedule. Our shuttle services are perfect for conferences, weddings, corporate events, and private celebrations.',
    features: ['Multi-vehicle coordination', 'On-site dispatch', 'Custom routes', 'Corporate billing'],
  },
  {
    slug: 'hourly',
    title: 'Hourly Charter',
    shortDescription: 'A dedicated driver and vehicle at your disposal for as long as you need.',
    fullDescription:
      'Need a vehicle on standby? Our hourly charter service gives you a dedicated driver and vehicle for meetings, errands, or extended travel across the city and beyond.',
    features: ['Dedicated driver', 'Flexible hours', 'Multiple vehicle options', 'City & out-of-town travel'],
  },
];

export type Vehicle = {
  name: string;
  capacity: string;
  description: string;
  idealFor: string;
};

export const fleet: Vehicle[] = [
  {
    name: 'Executive Sedan',
    capacity: '1–3 passengers',
    description: 'Comfortable and discreet sedans for business travel and airport transfers.',
    idealFor: 'Airport transfers, business meetings',
  },
  {
    name: 'Premium SUV',
    capacity: '4–6 passengers',
    description: 'Spacious SUVs equipped for city roads and rougher terrain alike.',
    idealFor: 'Reliable tours, family trips',
  },
  {
    name: 'Minivan',
    capacity: '7–14 passengers',
    description: 'Roomy minivans perfect for small groups and event shuttles.',
    idealFor: 'Group shuttles, corporate events',
  },
  {
    name: 'Reliable Coach',
    capacity: '15+ passengers',
    description: 'Large coaches for conferences, weddings, and large-scale movements.',
    idealFor: 'Conferences, weddings, large groups',
  },
];

export const faqs = [
  {
    question: 'How do I book a ride?',
    answer: 'Use the booking widget on our homepage or the full booking page to select your service, pickup location, date, and passengers.',
  },
  {
    question: 'Do you operate outside Maputo?',
    answer: 'Yes. We provide transfers and tours across Mozambique, including Vilankulu, Pemba, and the Bazaruto Archipelago region.',
  },
  {
    question: 'Can I book a vehicle by the hour?',
    answer: 'Absolutely. Our hourly charter service gives you a dedicated driver and vehicle for as long as you need.',
  },
  {
    question: 'What happens if my flight is delayed?',
    answer: 'We track flights for airport transfers and adjust pickup times automatically at no extra charge.',
  },
  {
    question: 'Do you offer corporate accounts?',
    answer: 'Yes. Contact us through the corporate page to set up a tailored billing and dispatch arrangement.',
  },
];

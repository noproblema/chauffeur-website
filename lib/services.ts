export type Locale = 'en' | 'pt';

/** A string translated into every supported locale. */
export type LocalizedString = Record<Locale, string>;

export type FixedRoute = {
  id: string;
  pickup: LocalizedString;
  dropoff: LocalizedString;
  price: number;
  currency: string;
};

export type Tour = {
  id: string;
  name: LocalizedString;
  duration: LocalizedString;
  price: number;
  currency: string;
};

export type ShuttleRoute = {
  id: string;
  name: LocalizedString;
  schedule: LocalizedString;
  price: number;
  currency: string;
};

export type CharterRate = {
  hourly: number;
  currency: string;
  minimumHours: number;
};

export const fixedRoutes: FixedRoute[] = [
  {
    id: 'maputo-airport-to-city',
    pickup: { en: 'Maputo Airport', pt: 'Aeroporto de Maputo' },
    dropoff: { en: 'Maputo City Centre', pt: 'Centro da Cidade de Maputo' },
    price: 50,
    currency: 'USD',
  },
  {
    id: 'maputo-to-tofo',
    pickup: { en: 'Maputo', pt: 'Maputo' },
    dropoff: { en: 'Tofo, Inhambane', pt: 'Tofo, Inhambane' },
    price: 180,
    currency: 'USD',
  },
  {
    id: 'inhambane-airport-to-tofo',
    pickup: { en: 'Inhambane Airport', pt: 'Aeroporto de Inhambane' },
    dropoff: { en: 'Tofo', pt: 'Tofo' },
    price: 35,
    currency: 'USD',
  },
  {
    id: 'vilanculos-to-bazaruto',
    pickup: { en: 'Vilanculos', pt: 'Vilanculos' },
    dropoff: { en: 'Bazaruto Archipelago', pt: 'Arquipélago de Bazaruto' },
    price: 120,
    currency: 'USD',
  },
];

export const tours: Tour[] = [
  {
    id: 'maputo-city-tour',
    name: { en: 'Maputo City Tour', pt: 'Passeio pela Cidade de Maputo' },
    duration: { en: '4 hours', pt: '4 horas' },
    price: 120,
    currency: 'USD',
  },
  {
    id: 'inhambane-tofo-day',
    name: { en: 'Inhambane & Tofo Day Trip', pt: 'Passeio de Um Dia em Inhambane e Tofo' },
    duration: { en: '8 hours', pt: '8 horas' },
    price: 180,
    currency: 'USD',
  },
  {
    id: 'bazaruto-getaway',
    name: { en: 'Bazaruto Island Getaway', pt: 'Escapadela à Ilha de Bazaruto' },
    duration: { en: '2 days', pt: '2 dias' },
    price: 450,
    currency: 'USD',
  },
];

export const shuttleRoutes: ShuttleRoute[] = [
  {
    id: 'maputo-to-tofo-shuttle',
    name: { en: 'Maputo ↔ Tofo', pt: 'Maputo ↔ Tofo' },
    schedule: { en: 'Daily at 08:00', pt: 'Diariamente às 08:00' },
    price: 35,
    currency: 'USD',
  },
  {
    id: 'maputo-to-vilanculos-shuttle',
    name: { en: 'Maputo ↔ Vilanculos', pt: 'Maputo ↔ Vilanculos' },
    schedule: { en: 'Tuesday, Thursday, Saturday', pt: 'Terça, Quinta, Sábado' },
    price: 55,
    currency: 'USD',
  },
];

export const charterRate = {
  hourly: 25,
  currency: 'USD',
  minimumHours: 3,
};

export type ServicesData = {
  fixedRoutes: FixedRoute[];
  tours: Tour[];
  shuttleRoutes: ShuttleRoute[];
  charterRate: CharterRate;
};

export const staticServices: ServicesData = {
  fixedRoutes,
  tours,
  shuttleRoutes,
  charterRate,
};

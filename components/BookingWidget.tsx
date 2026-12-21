'use client';

import React, { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { submitBooking } from '@/app/actions/booking';
import {
  BookingFormData,
  BookingResult,
  passengerOptions,
  ServiceType,
} from '@/lib/booking';
import { staticServices, type ServicesData } from '@/lib/services';
import { routing } from '@/i18n/routing';

type Locale = (typeof routing.locales)[number];

type BookingWidgetProps = {
  services?: ServicesData;
};

const initialFormData: BookingFormData = {
  serviceType: 'transfer',
  pickupLocation: '',
  dropoffLocation: '',
  dateTime: '',
  passengers: '',
  name: '',
  email: '',
  phone: '',
  notes: '',
  routeId: '',
  tourId: '',
  shuttleRouteId: '',
  hourlyHours: '',
};

/** Shared class strings so every field stays visually consistent. */
const labelClass =
  'block text-xs font-bold text-brand-gold uppercase tracking-wide mb-1';
const inputBaseClass =
  'w-full bg-slate-800 border text-white py-3 px-4 rounded focus:outline-none focus:border-brand-gold transition-colors';
const errorTextClass = 'text-red-400 text-xs mt-1';

function fieldClass(hasError: boolean, extra = '') {
  return `${inputBaseClass} ${hasError ? 'border-red-500' : 'border-slate-600'} ${extra}`.trim();
}

const BookingWidget: React.FC<BookingWidgetProps> = ({ services }) => {
  const t = useTranslations('booking');
  const locale = useLocale() as Locale;
  const { fixedRoutes, tours, shuttleRoutes, charterRate } =
    services ?? staticServices;
  const [formData, setFormData] = useState<BookingFormData>(initialFormData);
  const [result, setResult] = useState<BookingResult | null>(null);
  const [pending, setPending] = useState(false);

  const hasError = (field: keyof BookingFormData) =>
    Boolean(result?.errors?.[field]);

  const updateField = (field: keyof BookingFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (result?.errors?.[field]) {
      setResult((prev) =>
        prev ? { ...prev, errors: { ...prev.errors, [field]: undefined } } : null
      );
    }
  };

  /** Update the form together with the fields derived from a selection. */
  const selectService = (patch: Partial<BookingFormData>) => {
    setFormData((prev) => ({ ...prev, ...patch }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPending(true);
    setResult(null);

    try {
      const response = await submitBooking(formData, locale);
      setResult(response);
      if (response.success) {
        setFormData(initialFormData);
      }
    } finally {
      setPending(false);
    }
  };

  const renderServiceSpecificFields = () => {
    switch (formData.serviceType) {
      case 'transfer':
        return (
          <div className="col-span-1 md:col-span-2 lg:col-span-4">
            <label className={labelClass}>{t('route')}</label>
            <select
              value={formData.routeId}
              onChange={(e) => {
                const value = e.target.value;
                const route = fixedRoutes.find((r) => r.id === value);
                selectService({
                  routeId: value,
                  pickupLocation: route ? route.pickup[locale] : formData.pickupLocation,
                  dropoffLocation: route ? route.dropoff[locale] : formData.dropoffLocation,
                });
              }}
              className={fieldClass(hasError('routeId'))}
            >
              <option value="">{t('selectRoute')}</option>
              {fixedRoutes.map((route) => (
                <option key={route.id} value={route.id}>
                  {route.pickup[locale]} → {route.dropoff[locale]} ({route.price}{' '}
                  {route.currency})
                </option>
              ))}
            </select>
          </div>
        );
      case 'tour':
        return (
          <div className="col-span-1 md:col-span-2 lg:col-span-4">
            <label className={labelClass}>{t('tour')}</label>
            <select
              value={formData.tourId}
              onChange={(e) => {
                const value = e.target.value;
                const tour = tours.find((item) => item.id === value);
                selectService({
                  tourId: value,
                  pickupLocation: tour ? tour.name[locale] : formData.pickupLocation,
                  dropoffLocation: '',
                });
              }}
              className={fieldClass(hasError('tourId'))}
            >
              <option value="">{t('selectTour')}</option>
              {tours.map((tour) => (
                <option key={tour.id} value={tour.id}>
                  {tour.name[locale]} — {tour.duration[locale]} ({tour.price}{' '}
                  {tour.currency})
                </option>
              ))}
            </select>
          </div>
        );
      case 'shuttle':
        return (
          <div className="col-span-1 md:col-span-2 lg:col-span-4">
            <label className={labelClass}>{t('shuttleRoute')}</label>
            <select
              value={formData.shuttleRouteId}
              onChange={(e) => {
                const value = e.target.value;
                const shuttle = shuttleRoutes.find((s) => s.id === value);
                selectService({
                  shuttleRouteId: value,
                  pickupLocation: shuttle
                    ? shuttle.name[locale]
                    : formData.pickupLocation,
                  dropoffLocation: '',
                });
              }}
              className={fieldClass(hasError('shuttleRouteId'))}
            >
              <option value="">{t('selectShuttle')}</option>
              {shuttleRoutes.map((route) => (
                <option key={route.id} value={route.id}>
                  {route.name[locale]} — {route.schedule[locale]} ({route.price}{' '}
                  {route.currency})
                </option>
              ))}
            </select>
          </div>
        );
      case 'hourly':
        return (
          <div className="col-span-1">
            <label className={labelClass}>{t('hours')}</label>
            <input
              type="number"
              min={charterRate.minimumHours}
              value={formData.hourlyHours}
              onChange={(e) => updateField('hourlyHours', e.target.value)}
              placeholder={`Min ${charterRate.minimumHours}`}
              className={fieldClass(hasError('hourlyHours'), 'placeholder-gray-500')}
            />
          </div>
        );
      default:
        return null;
    }
  };

  const renderTextField = (
    id: string,
    label: string,
    field: keyof BookingFormData,
    options: { type?: string; placeholder?: string } = {}
  ) => (
    <div className="col-span-1">
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <input
        id={id}
        type={options.type ?? 'text'}
        value={formData[field] as string}
        onChange={(e) => updateField(field, e.target.value)}
        placeholder={options.placeholder}
        className={fieldClass(hasError(field), 'placeholder-gray-500')}
      />
      {result?.errors?.[field] && (
        <p className={errorTextClass}>{result.errors[field]}</p>
      )}
    </div>
  );

  return (
    <div className="bg-slate-900 rounded-lg shadow-2xl p-6 max-w-5xl mx-auto -mt-20 relative z-10 border border-slate-700">
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="col-span-1">
            <label htmlFor="service-type" className={labelClass}>
              {t('serviceType')}
            </label>
            <select
              id="service-type"
              value={formData.serviceType}
              onChange={(e) =>
                updateField('serviceType', e.target.value as ServiceType)
              }
              className={fieldClass(hasError('serviceType'))}
            >
              <option value="transfer">{t('options.transfer')}</option>
              <option value="hourly">{t('options.hourly')}</option>
              <option value="tour">{t('options.tour')}</option>
              <option value="shuttle">{t('options.shuttle')}</option>
            </select>
            {result?.errors?.serviceType && (
              <p className={errorTextClass}>{result.errors.serviceType}</p>
            )}
          </div>

          {renderServiceSpecificFields()}

          <div className="col-span-1">
            <label htmlFor="date-time" className={labelClass}>
              {t('dateTime')}
            </label>
            <input
              id="date-time"
              type="datetime-local"
              value={formData.dateTime}
              onChange={(e) => updateField('dateTime', e.target.value)}
              className={fieldClass(hasError('dateTime'), '[color-scheme:dark]')}
            />
            {result?.errors?.dateTime && (
              <p className={errorTextClass}>{result.errors.dateTime}</p>
            )}
          </div>

          <div className="col-span-1">
            <label htmlFor="passengers" className={labelClass}>
              {t('passengers')}
            </label>
            <select
              id="passengers"
              value={formData.passengers}
              onChange={(e) => updateField('passengers', e.target.value)}
              className={fieldClass(hasError('passengers'))}
            >
              <option value="">{t('passengers')}</option>
              {passengerOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {result?.errors?.passengers && (
              <p className={errorTextClass}>{result.errors.passengers}</p>
            )}
          </div>

          {formData.serviceType === 'hourly' && (
            <>
              {renderTextField('pickup-location', t('pickup'), 'pickupLocation', {
                placeholder: 'Airport or Address',
              })}
              {renderTextField(
                'dropoff-location',
                t('dropoff'),
                'dropoffLocation',
                { placeholder: 'Airport or Address' }
              )}
            </>
          )}

          {renderTextField('name', t('name'), 'name', {
            placeholder: 'Your name',
          })}
          {renderTextField('email', t('email'), 'email', {
            type: 'email',
            placeholder: 'you@example.com',
          })}
          {renderTextField('phone', t('phone'), 'phone', {
            type: 'tel',
            placeholder: '+258 84 123 4567',
          })}
        </div>

        <div className="mt-4">
          <label htmlFor="notes" className={labelClass}>
            {t('notes')}
          </label>
          <textarea
            id="notes"
            value={formData.notes}
            onChange={(e) => updateField('notes', e.target.value)}
            placeholder={t('notesPlaceholder')}
            rows={3}
            className={`${inputBaseClass} border-slate-600 placeholder-gray-500`}
          />
        </div>

        <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          {result?.message && (
            <div
              className={`text-sm ${
                result.success ? 'text-green-400' : 'text-red-400'
              }`}
              role={result.success ? 'status' : 'alert'}
            >
              {result.success && result.reference && (
                <span className="block font-semibold">
                  Reference: {result.reference}
                </span>
              )}
              {result.message}
            </div>
          )}
          <button
            type="submit"
            disabled={pending}
            className="bg-brand-red text-white font-bold py-3 px-8 rounded-full hover:bg-red-800 transition-colors w-full md:w-auto shadow-lg shadow-red-900/30 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {pending ? t('submitting') : t('submit')}
          </button>
        </div>
      </form>
    </div>
  );
};

export default BookingWidget;

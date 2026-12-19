'use client';

import React, { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { submitBooking } from '@/app/actions/booking';
import { BookingFormData, BookingResult, passengerOptions, ServiceType } from '@/lib/booking';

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
};

const BookingWidget: React.FC = () => {
  const t = useTranslations('booking');
  const locale = useLocale();
  const [formData, setFormData] = useState<BookingFormData>(initialFormData);
  const [result, setResult] = useState<BookingResult | null>(null);
  const [pending, setPending] = useState(false);

  const updateField = (field: keyof BookingFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (result?.errors?.[field]) {
      setResult((prev) =>
        prev ? { ...prev, errors: { ...prev.errors, [field]: undefined } } : null
      );
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPending(true);
    setResult(null);

    const response = await submitBooking(formData, locale as 'en' | 'pt');
    setResult(response);
    setPending(false);

    if (response.success) {
      setFormData(initialFormData);
    }
  };

  const needsDropoff = formData.serviceType === 'transfer' || formData.serviceType === 'tour';

  return (
    <div className="bg-slate-900 rounded-lg shadow-2xl p-6 max-w-5xl mx-auto -mt-20 relative z-10 border border-slate-700">
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="col-span-1">
            <label htmlFor="service-type" className="block text-xs font-bold text-brand-gold uppercase tracking-wide mb-1">
              {t('serviceType')}
            </label>
            <select
              id="service-type"
              value={formData.serviceType}
              onChange={(e) => updateField('serviceType', e.target.value as ServiceType)}
              className={`w-full bg-slate-800 border ${result?.errors?.serviceType ? 'border-red-500' : 'border-slate-600'} text-white py-3 px-4 rounded focus:outline-none focus:border-brand-gold transition-colors`}
            >
              <option value="transfer">{t('options.transfer')}</option>
              <option value="hourly">{t('options.hourly')}</option>
              <option value="tour">{t('options.tour')}</option>
              <option value="shuttle">{t('options.shuttle')}</option>
            </select>
            {result?.errors?.serviceType && (
              <p className="text-red-400 text-xs mt-1">{result.errors.serviceType}</p>
            )}
          </div>

          <div className="col-span-1">
            <label htmlFor="pickup-location" className="block text-xs font-bold text-brand-gold uppercase tracking-wide mb-1">
              {t('pickup')}
            </label>
            <input
              id="pickup-location"
              type="text"
              value={formData.pickupLocation}
              onChange={(e) => updateField('pickupLocation', e.target.value)}
              placeholder="Airport or Address"
              className={`w-full bg-slate-800 border ${result?.errors?.pickupLocation ? 'border-red-500' : 'border-slate-600'} text-white py-3 px-4 rounded focus:outline-none focus:border-brand-gold transition-colors placeholder-gray-500`}
            />
            {result?.errors?.pickupLocation && (
              <p className="text-red-400 text-xs mt-1">{result.errors.pickupLocation}</p>
            )}
          </div>

          <div className="col-span-1">
            <label htmlFor="dropoff-location" className="block text-xs font-bold text-brand-gold uppercase tracking-wide mb-1">
              {t('dropoff')}
            </label>
            <input
              id="dropoff-location"
              type="text"
              value={formData.dropoffLocation}
              onChange={(e) => updateField('dropoffLocation', e.target.value)}
              placeholder={needsDropoff ? 'Airport or Address' : 'Optional'}
              disabled={!needsDropoff}
              className={`w-full bg-slate-800 border ${result?.errors?.dropoffLocation ? 'border-red-500' : 'border-slate-600'} ${needsDropoff ? 'text-white' : 'text-gray-400'} py-3 px-4 rounded focus:outline-none focus:border-brand-gold transition-colors placeholder-gray-500 disabled:opacity-50 disabled:cursor-not-allowed`}
            />
            {result?.errors?.dropoffLocation && (
              <p className="text-red-400 text-xs mt-1">{result.errors.dropoffLocation}</p>
            )}
          </div>

          <div className="col-span-1">
            <label htmlFor="date-time" className="block text-xs font-bold text-brand-gold uppercase tracking-wide mb-1">
              {t('dateTime')}
            </label>
            <input
              id="date-time"
              type="datetime-local"
              value={formData.dateTime}
              onChange={(e) => updateField('dateTime', e.target.value)}
              className={`w-full bg-slate-800 border ${result?.errors?.dateTime ? 'border-red-500' : 'border-slate-600'} text-white py-3 px-4 rounded focus:outline-none focus:border-brand-gold transition-colors [color-scheme:dark]`}
            />
            {result?.errors?.dateTime && (
              <p className="text-red-400 text-xs mt-1">{result.errors.dateTime}</p>
            )}
          </div>

          <div className="col-span-1">
            <label htmlFor="passengers" className="block text-xs font-bold text-brand-gold uppercase tracking-wide mb-1">
              {t('passengers')}
            </label>
            <select
              id="passengers"
              value={formData.passengers}
              onChange={(e) => updateField('passengers', e.target.value)}
              className={`w-full bg-slate-800 border ${result?.errors?.passengers ? 'border-red-500' : 'border-slate-600'} text-white py-3 px-4 rounded focus:outline-none focus:border-brand-gold transition-colors`}
            >
              <option value="">{t('passengers')}</option>
              {passengerOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {result?.errors?.passengers && (
              <p className="text-red-400 text-xs mt-1">{result.errors.passengers}</p>
            )}
          </div>

          <div className="col-span-1">
            <label htmlFor="name" className="block text-xs font-bold text-brand-gold uppercase tracking-wide mb-1">
              {t('name')}
            </label>
            <input
              id="name"
              type="text"
              value={formData.name}
              onChange={(e) => updateField('name', e.target.value)}
              placeholder="Your name"
              className={`w-full bg-slate-800 border ${result?.errors?.name ? 'border-red-500' : 'border-slate-600'} text-white py-3 px-4 rounded focus:outline-none focus:border-brand-gold transition-colors placeholder-gray-500`}
            />
            {result?.errors?.name && (
              <p className="text-red-400 text-xs mt-1">{result.errors.name}</p>
            )}
          </div>

          <div className="col-span-1">
            <label htmlFor="email" className="block text-xs font-bold text-brand-gold uppercase tracking-wide mb-1">
              {t('email')}
            </label>
            <input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => updateField('email', e.target.value)}
              placeholder="you@example.com"
              className={`w-full bg-slate-800 border ${result?.errors?.email ? 'border-red-500' : 'border-slate-600'} text-white py-3 px-4 rounded focus:outline-none focus:border-brand-gold transition-colors placeholder-gray-500`}
            />
            {result?.errors?.email && (
              <p className="text-red-400 text-xs mt-1">{result.errors.email}</p>
            )}
          </div>

          <div className="col-span-1">
            <label htmlFor="phone" className="block text-xs font-bold text-brand-gold uppercase tracking-wide mb-1">
              {t('phone')}
            </label>
            <input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              placeholder="+258 84 123 4567"
              className={`w-full bg-slate-800 border ${result?.errors?.phone ? 'border-red-500' : 'border-slate-600'} text-white py-3 px-4 rounded focus:outline-none focus:border-brand-gold transition-colors placeholder-gray-500`}
            />
            {result?.errors?.phone && (
              <p className="text-red-400 text-xs mt-1">{result.errors.phone}</p>
            )}
          </div>
        </div>

        <div className="mt-4">
          <label htmlFor="notes" className="block text-xs font-bold text-brand-gold uppercase tracking-wide mb-1">
            {t('notes')}
          </label>
          <textarea
            id="notes"
            value={formData.notes}
            onChange={(e) => updateField('notes', e.target.value)}
            placeholder={t('notesPlaceholder')}
            rows={3}
            className="w-full bg-slate-800 border border-slate-600 text-white py-3 px-4 rounded focus:outline-none focus:border-brand-gold transition-colors placeholder-gray-500"
          />
        </div>

        <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          {result?.message && (
            <div
              className={`text-sm ${result.success ? 'text-green-400' : 'text-red-400'}`}
              role={result.success ? 'status' : 'alert'}
            >
              {result.success && result.reference && (
                <span className="block font-semibold">Reference: {result.reference}</span>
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

import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import BookingWidget from '@/components/BookingWidget';
import ServiceCard from '@/components/ServiceCard';
import { getServices } from '@/lib/services.server';
import { Plane, Map, Sun, Users } from 'lucide-react';

export default async function Home() {
  const services = await getServices();
  const t = await getTranslations();

  return (
    <>
      {/* Hero Section with Tropical Gradient */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-[url('/mozambique-coast.jpg')] bg-cover bg-center"
        ></div>

        {/* Vibrant Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-green/50 to-brand-navy/70"></div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="relative w-full max-w-2xl aspect-[4/1] mx-auto mb-6">
            <Image
              src="/title_text.png"
              alt="No Food for Lazy Man Transport"
              fill
              className="object-contain drop-shadow-lg"
              priority
            />
          </div>
          <p className="text-xl text-brand-sand mb-10 font-light max-w-2xl mx-auto">
            {t('hero.subtitle')}
          </p>
        </div>
      </section>

      {/* Booking Widget - Now with a white background to pop against the sand page color */}
      <div className="px-4 pb-20">
        <BookingWidget services={services} />
      </div>

      {/* Services Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl font-bold text-brand-navy mb-4">{t('homeServices.title')}</h2>
          <p className="text-brand-green/80 max-w-2xl mx-auto">{t('homeServices.subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <ServiceCard
            title={t('homeServices.airport.title')}
            description={t('homeServices.airport.description')}
            icon={<Plane size={24} className="text-brand-green" />}
            href="/services/transfers"
          />
          <ServiceCard
            title={t('homeServices.tours.title')}
            description={t('homeServices.tours.description')}
            icon={<Map size={24} className="text-brand-green" />}
            href="/services/tours"
          />
          <ServiceCard
            title={t('homeServices.safari.title')}
            description={t('homeServices.safari.description')}
            icon={<Sun size={24} className="text-brand-green" />}
            href="/services/tours"
          />
          <ServiceCard
            title={t('homeServices.shuttle.title')}
            description={t('homeServices.shuttle.description')}
            icon={<Users size={24} className="text-brand-green" />}
            href="/services/shuttles"
          />
        </div>
      </section>
    </>
  );
}

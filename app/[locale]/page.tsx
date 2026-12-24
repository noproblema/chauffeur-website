
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import BookingWidget from '@/components/BookingWidget';
import ServiceCard from '@/components/ServiceCard';
import { getServices } from '@/lib/services.server';
import { businessName } from '@/lib/content';
import { Map, Plane, Clock, Users } from 'lucide-react';

export default async function Home() {
  const services = await getServices();
  const t = await getTranslations();

  const serviceCards = [
    {
      key: 'airport',
      icon: <Plane size={24} className="text-brand-green" />,
      href: '/services/transfers',
    },
    {
      key: 'tours',
      icon: <Map size={24} className="text-brand-green" />,
      href: '/services/tours',
    },
    {
      key: 'charter',
      icon: <Clock size={24} className="text-brand-green" />,
      href: '/services/hourly',
    },
    {
      key: 'shuttle',
      icon: <Users size={24} className="text-brand-green" />,
      href: '/services/shuttles',
    },
  ] as const;

  return (
    <>
      {/* Hero Section with Tropical Gradient */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('/mozambique-coast.jpg')] bg-cover bg-center" />

        {/* Vibrant Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-green/50 to-brand-navy/70" />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="relative w-full max-w-2xl aspect-[4/1] mx-auto mb-6">
            <Image
              src="/title_text.png"
              alt={`${businessName} Transport`}
              fill
              className="object-contain drop-shadow-lg"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
          <p className="text-xl text-brand-sand mb-10 font-light max-w-2xl mx-auto">
            {t('hero.subtitle')}
          </p>
        </div>
      </section>

      {/* Booking Widget */}
      <div className="px-4 pb-20">
        <BookingWidget services={services} />
      </div>

      {/* Services Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl font-bold text-brand-navy mb-4">
            {t('homeServices.title')}
          </h2>
          <p className="text-brand-green/80 max-w-2xl mx-auto">
            {t('homeServices.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {serviceCards.map((card) => (
            <ServiceCard
              key={card.key}
              title={t(`homeServices.${card.key}.title`)}
              description={t(`homeServices.${card.key}.description`)}
              icon={card.icon}
              href={card.href}
            />
          ))}
        </div>
      </section>
    </>
  );
}


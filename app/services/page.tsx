import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import Section from '@/components/Section';
import { services } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Our Services | No Food for Lazy Man',
  description: 'Reliable transfers, tours, shuttles, and hourly charter services across Mozambique.',
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Our Services"
        description="Reliable ground transportation tailored to your needs."
      />
      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => (
            <div
              key={service.slug}
              className="bg-white p-8 rounded-xl shadow-lg border border-brand-green/10"
            >
              <h3 className="font-serif text-2xl font-bold text-brand-navy mb-4">
                {service.title}
              </h3>
              <p className="text-brand-navy/80 mb-6">{service.shortDescription}</p>
              <Link
                href={`/services/${service.slug}`}
                className="inline-block bg-brand-green text-white px-6 py-2 rounded-full font-semibold hover:bg-green-800 transition-colors"
              >
                Learn More
              </Link>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}

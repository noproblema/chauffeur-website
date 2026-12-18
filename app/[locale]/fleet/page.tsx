import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import Section from '@/components/Section';
import { fleet } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Our Fleet | No Food for Lazy Man',
  description: 'Explore our range of executive sedans, premium SUVs, minivans, and reliable coaches.',
};

export default function FleetPage() {
  return (
    <>
      <PageHeader
        title="Our Fleet"
        description="Based in Tofo, Inhambane — a vehicle for every journey across Mozambique."
      />
      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {fleet.map((vehicle) => (
            <div
              key={vehicle.name}
              className="bg-white p-8 rounded-xl shadow-lg border border-brand-green/10"
            >
              <h3 className="font-serif text-2xl font-bold text-brand-navy mb-2">
                {vehicle.name}
              </h3>
              <p className="text-brand-green font-semibold mb-4">{vehicle.capacity}</p>
              <p className="text-brand-navy/80 mb-4">{vehicle.description}</p>
              <p className="text-sm text-brand-navy/60">
                <span className="font-semibold">Ideal for:</span> {vehicle.idealFor}
              </p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}

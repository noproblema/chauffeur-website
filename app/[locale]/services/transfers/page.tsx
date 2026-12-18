import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import Section from '@/components/Section';
import { services } from '@/lib/content';

const service = services.find((s) => s.slug === 'transfers')!;

export const metadata: Metadata = {
  title: 'Airport Transfers | No Food for Lazy Man',
  description: service.shortDescription,
};

export default function TransfersPage() {
  return (
    <>
      <PageHeader title={service.title} description={service.shortDescription} />
      <Section>
        <p className="text-lg text-brand-navy/80 mb-8">{service.fullDescription}</p>
        <h3 className="font-serif text-2xl font-bold text-brand-navy mb-4">What&apos;s Included</h3>
        <ul className="list-disc list-inside space-y-2 text-brand-navy/80">
          {service.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </Section>
    </>
  );
}

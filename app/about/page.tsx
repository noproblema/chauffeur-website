import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import Section from '@/components/Section';
import { contact } from '@/lib/content';

export const metadata: Metadata = {
  title: 'About Us | No Food for Lazy Man',
  description: 'Learn about No Food for Lazy Man and our commitment to reliable ground transportation in Mozambique.',
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About Us"
        description="Reliable ground transportation, driven by local expertise and genuine care."
      />
      <Section>
        <div className="max-w-3xl mx-auto space-y-6 text-brand-navy/80">
          <p>
            No Food for Lazy Man was founded on a simple belief: getting from one place to another
            should be safe, comfortable, and completely stress-free. What started as a small fleet in
            Maputo has grown into a trusted transport partner for visitors, locals, and businesses
            across Mozambique.
          </p>
          <p>
            Our drivers know the roads, the shortcuts, and the hidden gems from the capital to the
            coastline. Whether you need an airport pickup, a day tour, or a full corporate shuttle
            operation, we bring the same standard of punctuality and professionalism to every ride.
          </p>
          <p>
            We are proud to be a locally owned business that invests in our team and our community,
            because reliable service starts with people who care.
          </p>
          <div className="pt-8 border-t border-brand-teal/10">
            <h3 className="font-serif text-2xl font-bold text-brand-navy mb-4">Contact</h3>
            <p className="mb-1"><strong>Phone:</strong> {contact.phone}</p>
            <p className="mb-1"><strong>Email:</strong> {contact.email}</p>
            <p><strong>Address:</strong> {contact.address}</p>
          </div>
        </div>
      </Section>
    </>
  );
}

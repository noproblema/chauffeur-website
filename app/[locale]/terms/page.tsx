import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import Section from '@/components/Section';

export const metadata: Metadata = {
  title: 'Terms of Service | No Food for Lazy Man',
  description: 'Read our terms of service before booking a ride.',
};

export default function TermsPage() {
  return (
    <>
      <PageHeader title="Terms of Service" description="The rules and guidelines for using our services." />
      <Section>
        <div className="max-w-3xl mx-auto space-y-6 text-brand-navy/80">
          <p>
            By booking a service with No Food for Lazy Man, you agree to the following terms and
            conditions.
          </p>
          <h3 className="font-serif text-xl font-bold text-brand-navy">Bookings</h3>
          <p>
            All bookings are subject to availability. We recommend booking in advance, especially
            during peak travel seasons.
          </p>
          <h3 className="font-serif text-xl font-bold text-brand-navy">Cancellations</h3>
          <p>
            Cancellations made at least 24 hours before the scheduled pickup time are eligible for a
            full refund. Cancellations within 24 hours may be subject to a cancellation fee.
          </p>
          <h3 className="font-serif text-xl font-bold text-brand-navy">Liability</h3>
          <p>
            No Food for Lazy Man is committed to safe and reliable service. We are not liable for delays
            caused by traffic, weather, or other circumstances beyond our control.
          </p>
          <h3 className="font-serif text-xl font-bold text-brand-navy">Changes to Terms</h3>
          <p>
            We may update these terms from time to time. Continued use of our services constitutes
            acceptance of the updated terms.
          </p>
        </div>
      </Section>
    </>
  );
}

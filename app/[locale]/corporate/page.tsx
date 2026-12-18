import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import Section from '@/components/Section';
import { contact } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Corporate Accounts | No Food for Lazy Man',
  description: 'Tailored transport solutions for businesses, conferences, and events in Mozambique.',
};

export default function CorporatePage() {
  return (
    <>
      <PageHeader
        title="Corporate Accounts"
        description="Reliable transport solutions for businesses, conferences, and events."
      />
      <Section>
        <div className="max-w-3xl mx-auto space-y-6 text-brand-navy/80">
          <p>
            No Food for Lazy Man partners with businesses of all sizes to provide dependable ground
            transportation. From daily staff shuttles to VIP airport transfers and large conference
            logistics, we design solutions that fit your schedule and budget.
          </p>
          <h3 className="font-serif text-2xl font-bold text-brand-navy">Benefits</h3>
          <ul className="list-disc list-inside space-y-2">
            <li>Consolidated monthly invoicing</li>
            <li>Dedicated account manager</li>
            <li>Priority booking and dispatch</li>
            <li>Custom reporting and tracking</li>
          </ul>
          <div className="pt-8 border-t border-brand-green/10">
            <h3 className="font-serif text-2xl font-bold text-brand-navy mb-4">Get in Touch</h3>
            <p className="mb-1"><strong>Phone:</strong> {contact.phone}</p>
            <p className="mb-1"><strong>Email:</strong> {contact.email}</p>
            <p><strong>Address:</strong> {contact.address}</p>
          </div>
        </div>
      </Section>
    </>
  );
}

import type { Metadata } from 'next';
import BookingWidget from '@/components/BookingWidget';
import PageHeader from '@/components/PageHeader';
import Section from '@/components/Section';

export const metadata: Metadata = {
  title: 'Book a Ride | No Food for Lazy Man',
  description: 'Book your reliable transfer, tour, or shuttle in Mozambique.',
};

export default function BookPage() {
  return (
    <>
      <PageHeader
        title="Book a Ride"
        description="Reserve your reliable transfer, tour, or shuttle in minutes."
      />
      <Section>
        <div className="max-w-4xl mx-auto">
          <BookingWidget />
        </div>
      </Section>
    </>
  );
}

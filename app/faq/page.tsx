import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import Section from '@/components/Section';
import { faqs } from '@/lib/content';

export const metadata: Metadata = {
  title: 'FAQs | No Food for Lazy Man',
  description: 'Find answers to frequently asked questions about our transport services.',
};

export default function FaqPage() {
  return (
    <>
      <PageHeader
        title="Frequently Asked Questions"
        description="Everything you need to know about booking with us."
      />
      <Section>
        <div className="max-w-3xl mx-auto space-y-8">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-brand-green/10">
              <h3 className="font-serif text-xl font-bold text-brand-navy mb-2">{faq.question}</h3>
              <p className="text-brand-navy/80">{faq.answer}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}

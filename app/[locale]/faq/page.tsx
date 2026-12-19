import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import PageHeader from '@/components/PageHeader';
import Section from '@/components/Section';
import { faqs } from '@/lib/content';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('faq.metadata');
  return {
    title: t('title'),
    description: t('description'),
  };
}

export default async function FaqPage() {
  const t = await getTranslations('faq');

  return (
    <>
      <PageHeader
        title={t('title')}
        description={t('subtitle')}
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

import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import PageHeader from '@/components/PageHeader';
import Section from '@/components/Section';
import { contact } from '@/lib/content';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('corporate.metadata');
  return {
    title: t('title'),
    description: t('description'),
  };
}

export default async function CorporatePage() {
  const t = await getTranslations('corporate');

  return (
    <>
      <PageHeader
        title={t('title')}
        description={t('subtitle')}
      />
      <Section>
        <div className="max-w-3xl mx-auto space-y-6 text-brand-navy/80">
          <p>{t('paragraph1')}</p>
          <h3 className="font-serif text-2xl font-bold text-brand-navy">{t('benefitsTitle')}</h3>
          <ul className="list-disc list-inside space-y-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <li key={index}>{t(`benefits.${index}`)}</li>
            ))}
          </ul>
          <div className="pt-8 border-t border-brand-green/10">
            <h3 className="font-serif text-2xl font-bold text-brand-navy mb-4">{t('contactTitle')}</h3>
            <p className="mb-1"><strong>{t('phoneLabel')}:</strong> {contact.phone}</p>
            <p className="mb-1"><strong>{t('emailLabel')}:</strong> {contact.email}</p>
            <p><strong>{t('addressLabel')}:</strong> {contact.address}</p>
          </div>
        </div>
      </Section>
    </>
  );
}

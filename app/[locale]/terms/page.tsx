import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import PageHeader from '@/components/PageHeader';
import Section from '@/components/Section';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('terms.metadata');
  return {
    title: t('title'),
    description: t('description'),
  };
}

export default async function TermsPage() {
  const t = await getTranslations('terms');

  return (
    <>
      <PageHeader title={t('title')} description={t('subtitle')} />
      <Section>
        <div className="max-w-3xl mx-auto space-y-6 text-brand-navy/80">
          <p>{t('intro')}</p>
          <h3 className="font-serif text-xl font-bold text-brand-navy">{t('bookingsTitle')}</h3>
          <p>{t('bookingsText')}</p>
          <h3 className="font-serif text-xl font-bold text-brand-navy">{t('cancellationsTitle')}</h3>
          <p>{t('cancellationsText')}</p>
          <h3 className="font-serif text-xl font-bold text-brand-navy">{t('liabilityTitle')}</h3>
          <p>{t('liabilityText')}</p>
          <h3 className="font-serif text-xl font-bold text-brand-navy">{t('changesTitle')}</h3>
          <p>{t('changesText')}</p>
        </div>
      </Section>
    </>
  );
}

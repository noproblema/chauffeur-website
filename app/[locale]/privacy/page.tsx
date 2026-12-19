import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import PageHeader from '@/components/PageHeader';
import Section from '@/components/Section';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('privacy.metadata');
  return {
    title: t('title'),
    description: t('description'),
  };
}

export default async function PrivacyPage() {
  const t = await getTranslations('privacy');

  return (
    <>
      <PageHeader title={t('title')} description={t('subtitle')} />
      <Section>
        <div className="max-w-3xl mx-auto space-y-6 text-brand-navy/80">
          <p>{t('intro')}</p>
          <h3 className="font-serif text-xl font-bold text-brand-navy">{t('collectTitle')}</h3>
          <p>{t('collectText')}</p>
          <h3 className="font-serif text-xl font-bold text-brand-navy">{t('useTitle')}</h3>
          <p>{t('useText')}</p>
          <h3 className="font-serif text-xl font-bold text-brand-navy">{t('securityTitle')}</h3>
          <p>{t('securityText')}</p>
          <p>{t('questions')}</p>
        </div>
      </Section>
    </>
  );
}

import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import PageHeader from '@/components/PageHeader';
import Section from '@/components/Section';
import { services } from '@/lib/content';

const service = services.find((s) => s.slug === 'transfers')!;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('serviceDetail.transfers.metadata');
  return {
    title: t('title'),
    description: t('description'),
  };
}

export default async function TransfersPage() {
  const t = await getTranslations('serviceDetail.transfers');
  const detailT = await getTranslations('serviceDetail');

  return (
    <>
      <PageHeader title={t('title')} description={t('description')} />
      <Section>
        <p className="text-lg text-brand-navy/80 mb-8">{t('description')}</p>
        <h3 className="font-serif text-2xl font-bold text-brand-navy mb-4">{detailT('included')}</h3>
        <ul className="list-disc list-inside space-y-2 text-brand-navy/80">
          {service.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </Section>
    </>
  );
}

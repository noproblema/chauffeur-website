import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import PageHeader from '@/components/PageHeader';
import Section from '@/components/Section';
import { services } from '@/lib/content';

function getService(slug: string) {
  const service = services.find((s) => s.slug === slug);
  if (!service) {
    throw new Error(`Unknown service slug: ${slug}`);
  }
  return service;
}

/** Shared metadata generation for every `/services/<slug>` page. */
export async function generateServiceMetadata(slug: string): Promise<Metadata> {
  const t = await getTranslations(`serviceDetail.${slug}.metadata`);
  return {
    title: t('title'),
    description: t('description'),
  };
}

/** Shared layout for every `/services/<slug>` page. */
export default async function ServiceDetailPage({ slug }: { slug: string }) {
  const service = getService(slug);
  const t = await getTranslations(`serviceDetail.${slug}`);
  const detailT = await getTranslations('serviceDetail');

  return (
    <>
      <PageHeader title={t('title')} description={t('description')} />
      <Section>
        <p className="text-lg text-brand-navy/80 mb-8">{t('description')}</p>
        <h3 className="font-serif text-2xl font-bold text-brand-navy mb-4">
          {detailT('included')}
        </h3>
        <ul className="list-disc list-inside space-y-2 text-brand-navy/80">
          {service.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </Section>
    </>
  );
}

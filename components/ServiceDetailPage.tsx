import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import PageHeader from '@/components/PageHeader';
import Section from '@/components/Section';

/** Shared metadata generation for every `/services/<slug>` page. */
export async function generateServiceMetadata(slug: string): Promise<Metadata> {
  const t = await getTranslations(`services.${slug}.metadata`);
  return {
    title: t('title'),
    description: t('description'),
  };
}

/** Shared layout for every `/services/<slug>` page. */
export default async function ServiceDetailPage({ slug }: { slug: string }) {
  const t = await getTranslations(`services.${slug}`);
  const detailT = await getTranslations('serviceDetail');
  const features = (t('features') as unknown) as string[];

  return (
    <>
      <PageHeader title={t('title')} description={t('shortDescription')} />
      <Section>
        <p className="text-lg text-brand-navy/80 mb-8">{t('fullDescription')}</p>
        <h3 className="font-serif text-2xl font-bold text-brand-navy mb-4">
          {detailT('included')}
        </h3>
        <ul className="list-disc list-inside space-y-2 text-brand-navy/80">
          {features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </Section>
    </>
  );
}

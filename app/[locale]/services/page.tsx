import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import Section from '@/components/Section';
import { services } from '@/lib/content';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('servicesPage.metadata');
  return {
    title: t('title'),
    description: t('description'),
  };
}

export default async function ServicesPage() {
  const t = await getTranslations('servicesPage');
  const detailT = await getTranslations('serviceDetail');
  const commonT = await getTranslations('common');

  return (
    <>
      <PageHeader
        title={t('title')}
        description={t('subtitle')}
      />
      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => (
            <div
              key={service.slug}
              className="bg-white p-8 rounded-xl shadow-lg border border-brand-green/10"
            >
              <h3 className="font-serif text-2xl font-bold text-brand-navy mb-4">
                {detailT(`${service.slug}.title`)}
              </h3>
              <p className="text-brand-navy/80 mb-6">{detailT(`${service.slug}.description`)}</p>
              <Link
                href={`/services/${service.slug}`}
                className="inline-block bg-brand-green text-white px-6 py-2 rounded-full font-semibold hover:bg-green-800 transition-colors"
              >
                {commonT('learnMore')}
              </Link>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}

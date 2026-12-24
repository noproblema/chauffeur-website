import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import Section from '@/components/Section';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('servicesPage.metadata');
  return {
    title: t('title'),
    description: t('description'),
  };
}

const serviceSlugs = ['transfers', 'tours', 'shuttles', 'hourly'] as const;

export default async function ServicesPage() {
  const t = await getTranslations('servicesPage');
  const commonT = await getTranslations('common');

  return (
    <>
      <PageHeader
        title={t('title')}
        description={t('subtitle')}
      />
      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {serviceSlugs.map((slug) => (
            <ServiceCard key={slug} slug={slug} learnMore={commonT('learnMore')} />
          ))}
        </div>
      </Section>
    </>
  );
}

async function ServiceCard({
  slug,
  learnMore,
}: {
  slug: (typeof serviceSlugs)[number];
  learnMore: string;
}) {
  const t = await getTranslations(`services.${slug}`);

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg border border-brand-green/10">
      <h3 className="font-serif text-2xl font-bold text-brand-navy mb-4">
        {t('title')}
      </h3>
      <p className="text-brand-navy/80 mb-6">{t('shortDescription')}</p>
      <Link
        href={`/services/${slug}`}
        className="inline-block bg-brand-green text-white px-6 py-2 rounded-full font-semibold hover:bg-green-800 transition-colors"
      >
        {learnMore}
      </Link>
    </div>
  );
}

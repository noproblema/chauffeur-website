import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import BookingWidget from '@/components/BookingWidget';
import PageHeader from '@/components/PageHeader';
import Section from '@/components/Section';
import { getServices } from '@/lib/services.server';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('book.metadata');
  return {
    title: t('title'),
    description: t('description'),
  };
}

export default async function BookPage() {
  const t = await getTranslations('book');
  const services = await getServices();

  return (
    <>
      <PageHeader
        title={t('title')}
        description={t('subtitle')}
      />
      <Section>
        <div className="max-w-4xl mx-auto">
          <BookingWidget services={services} />
        </div>
      </Section>
    </>
  );
}

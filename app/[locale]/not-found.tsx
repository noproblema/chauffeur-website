import { getTranslations } from 'next-intl/server';
import Link from 'next/link';

export default async function NotFound() {
  const t = await getTranslations('notFound');

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center max-w-2xl">
        <h1 className="font-serif text-6xl md:text-8xl font-bold text-brand-green mb-4">404</h1>
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-brand-navy mb-4">
          {t('title')}
        </h2>
        <p className="text-brand-navy/80 mb-8">{t('description')}</p>
        <Link
          href="/"
          className="inline-block bg-brand-green text-white px-8 py-3 rounded-full font-bold hover:bg-green-800 transition-colors"
        >
          {t('button')}
        </Link>
      </div>
    </div>
  );
}

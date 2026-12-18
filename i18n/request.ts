import { getRequestConfig } from 'next-intl/server';
import { routing } from './routing';

export default getRequestConfig(async ({ requestLocale }) => {
  const localeValue = await requestLocale;
  const locale = (routing.locales.includes(localeValue as 'en' | 'pt')
    ? localeValue
    : routing.defaultLocale) as 'en' | 'pt';

  return {
    locale,
    messages: (await import(`@/messages/${locale}.json`)).default,
  };
});

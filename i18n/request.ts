import { getRequestConfig } from 'next-intl/server';
import { routing } from './routing';
import { getLocaleMessages, type Locale } from '@/lib/messages';

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale: Locale = (routing.locales as readonly string[]).includes(
    requested ?? ''
  )
    ? (requested as Locale)
    : routing.defaultLocale;

  return {
    locale,
    messages: await getLocaleMessages(locale),
  };
});

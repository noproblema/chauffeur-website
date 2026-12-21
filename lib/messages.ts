import { routing } from '@/i18n/routing';

export type Locale = (typeof routing.locales)[number];

/**
 * Loads the translation bundle for a locale on the server.
 * Shared by the i18n request config and server actions so the
 * dynamic import lives in exactly one place.
 */
export async function getLocaleMessages(
  locale: string
): Promise<Record<string, unknown>> {
  const safeLocale: Locale = (routing.locales as readonly string[]).includes(locale)
    ? (locale as Locale)
    : routing.defaultLocale;

  return (await import(`@/messages/${safeLocale}.json`)).default as Record<
    string,
    unknown
  >;
}

/** Returns a nested section of a message bundle as a flat string map. */
export function getMessageSection(
  messages: Record<string, unknown>,
  ...path: string[]
): Record<string, string> {
  let current: unknown = messages;
  for (const key of path) {
    if (current && typeof current === 'object') {
      current = (current as Record<string, unknown>)[key];
    } else {
      return {};
    }
  }
  return (current && typeof current === 'object' ? current : {}) as Record<
    string,
    string
  >;
}

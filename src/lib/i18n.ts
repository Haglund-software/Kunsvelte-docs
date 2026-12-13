export const locales = ['en', 'no'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export function isLocale(value: string | undefined): value is Locale {
	return locales.includes(value as Locale);
}

/** `/guides` becomes `/no/guides`. Other URLs, files and already localized links are left alone. */
export function localizeHref(href: string, locale: string | undefined): string {
	if (!href.startsWith('/') || href.startsWith('//')) return href;

	const end = href.search(/[?#]/);
	const path = end < 0 ? href : href.slice(0, end);
	const suffix = end < 0 ? '' : href.slice(end);
	if (isLocale(path.split('/')[1]) || /\.[^/]+$/.test(path)) return href;

	const prefix = `/${isLocale(locale) ? locale : defaultLocale}`;
	return `${prefix}${path === '/' ? '' : path}${suffix}`;
}

/** The localStorage key for the last visited language, used by the redirect from `/`. */
export const localeKey = 'locale';

/** Each language's name in that language, for the language switcher. */
export const localeNames: Record<Locale, string> = { en: 'English', no: 'Norsk' };

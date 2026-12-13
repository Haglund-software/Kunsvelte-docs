import type { Locale } from './i18n.ts';

/** Every text outside the pages, in English. */
const english = {
	menu: 'Menu',
	language: 'Language',
	onThisPage: 'On this page',

	theme: 'Theme',
	themeSystem: 'System',
	themeLight: 'Light',
	themeDark: 'Dark',

	pager: 'Previous and next page',
	previous: 'Previous',
	next: 'Next',

	copy: 'Copy',
	copyCode: 'Copy code',
	copied: 'Copied',
	copyFailed: 'Copy failed',

	untranslatedTitle: 'Not translated yet',
	untranslatedText: 'This page is not available in your language yet, so it is shown in English.',

	// The default titles of <Callout>.
	note: 'Note',
	tip: 'Tip',
	warning: 'Warning',
	danger: 'Danger'
};

/** The other languages. Texts left out here are shown in English. */
const translations: Partial<Record<Locale, Partial<typeof english>>> = {
	no: {
		menu: 'Meny',
		language: 'Språk',
		onThisPage: 'På denne siden',

		theme: 'Tema',
		themeSystem: 'System',
		themeLight: 'Lyst',
		themeDark: 'Mørkt',

		pager: 'Forrige og neste side',
		previous: 'Forrige',
		next: 'Neste',

		copy: 'Kopier',
		copyCode: 'Kopier koden',
		copied: 'Kopiert',
		copyFailed: 'Kunne ikke kopiere',

		untranslatedTitle: 'Ikke oversatt ennå',
		untranslatedText: 'Denne siden finnes ikke på norsk ennå, så den vises på engelsk.',

		note: 'Merk',
		tip: 'Tips',
		warning: 'Advarsel',
		danger: 'Fare'
	}
};

/** The interface texts in a language. */
export function ui(locale: Locale) {
	return { ...english, ...translations[locale] };
}

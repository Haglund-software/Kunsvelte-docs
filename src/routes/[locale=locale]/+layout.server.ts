import { localeCookie } from '#lib/i18n.ts';
import type { LayoutServerLoad } from './$types';

// Runs on the first request and again whenever the language in the URL changes.
export const load: LayoutServerLoad = ({ params, cookies }) => {
	if (cookies.get(localeCookie) !== params.locale) {
		cookies.set(localeCookie, params.locale, { maxAge: 60 * 60 * 24 * 365 });
	}
};

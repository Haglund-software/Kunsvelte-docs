import { redirect } from '@sveltejs/kit';
import { defaultLocale, isLocale, localeCookie } from '#lib/i18n.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ cookies }) => {
	const saved = cookies.get(localeCookie);

	// Temporary, so the browser asks again after the language changes.
	redirect(307, `/${isLocale(saved) ? saved : defaultLocale}`);
};

import type { Handle } from '@sveltejs/kit/hooks';
import { isTheme, themeCookie } from '#lib/theme.ts';

// Sets the saved theme in the server-rendered HTML, so the page never flashes the wrong one.
export const handle: Handle = ({ event, resolve }) => {
	const theme = event.cookies.get(themeCookie);
	const attribute = isTheme(theme) ? `data-theme="${theme}"` : '';

	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%theme%', attribute)
	});
};

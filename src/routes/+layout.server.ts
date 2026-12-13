import { isTheme, themeCookie } from '#lib/theme.ts';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = ({ cookies }) => {
	const theme = cookies.get(themeCookie);

	return { theme: isTheme(theme) ? theme : undefined };
};

/** The daisyUI themes a reader can pick. They are defined in `src/routes/layout.css`. */
export const themes = ['wireframe', 'luxury'] as const;
export type Theme = (typeof themes)[number];

/** No cookie means the theme follows the system's light or dark setting. */
export const themeCookie = 'theme';

export function isTheme(value: string | undefined): value is Theme {
	return themes.includes(value as Theme);
}

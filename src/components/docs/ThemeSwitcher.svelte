<!-- Picks a light or dark theme, or follows the system setting. -->
<script lang="ts">
import { untrack } from 'svelte';
import type { Locale } from '#lib/i18n.ts';
import { themeCookie, type Theme } from '#lib/theme.ts';

/** `saved` is the choice the server read from the cookie. */
let { saved, locale }: { saved?: Theme; locale: Locale } = $props();

const texts: Record<Locale, { label: string; system: string; light: string; dark: string }> = {
	en: { label: 'Theme', system: 'System', light: 'Light', dark: 'Dark' },
	no: { label: 'Tema', system: 'System', light: 'Lys', dark: 'Mørk' }
};

const options = $derived<{ theme?: Theme; name: string }[]>([
	{ name: texts[locale].system },
	{ theme: 'wireframe', name: texts[locale].light },
	{ theme: 'luxury', name: texts[locale].dark }
]);

// The page's own attribute is the truth in the browser: `saved` isn't reloaded when the reader
// picks another theme.
let current = $state(
	untrack(() =>
		typeof document === 'undefined'
			? saved
			: (document.documentElement.dataset.theme as Theme | undefined)
	)
);

function select(theme: Theme | undefined) {
	current = theme;

	const root = document.documentElement;
	if (theme) root.dataset.theme = theme;
	else delete root.dataset.theme;

	// Kept for a year, or removed for "System".
	const maxAge = theme ? 60 * 60 * 24 * 365 : 0;
	document.cookie = `${themeCookie}=${theme ?? ''}; path=/; max-age=${maxAge}; samesite=lax`;
}
</script>

<div class="mb-4 flex gap-1" role="group" aria-label={texts[locale].label}>
	{#each options as option (option.theme)}
		<button
			class={['btn btn-sm', current === option.theme ? 'btn-neutral' : 'btn-ghost']}
			type="button"
			aria-pressed={current === option.theme}
			onclick={() => select(option.theme)}
		>
			{option.name}
		</button>
	{/each}
</div>

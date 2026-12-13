<!-- Links to the current page in each language. -->
<script lang="ts">
import { page } from '$app/state';
import { localeNames, locales, type Locale } from '#lib/i18n.ts';

let { current, label }: { current: Locale; label: string } = $props();

// The path after the language: `/no/guides` gives `/guides`.
const path = $derived(page.url.pathname.slice(`/${current}`.length));
</script>

<nav class="mb-4 flex gap-1" aria-label={label}>
	{#each locales as locale (locale)}
		<!-- No preload on hover: loading a page saves its language in the cookie. -->
		<a
			class={['btn btn-sm', locale === current ? 'btn-neutral' : 'btn-ghost']}
			href="/{locale}{path}"
			hreflang={locale}
			lang={locale}
			aria-current={locale === current ? 'true' : undefined}
			data-sveltekit-preload-data="false"
		>
			{localeNames[locale]}
		</a>
	{/each}
</nav>

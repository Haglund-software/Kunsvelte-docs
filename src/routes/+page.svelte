<!-- Sends the reader to the last visited language, or the default one. -->
<script lang="ts">
import { defaultLocale, localeKey, locales } from '#lib/i18n.ts';
</script>

<svelte:head>
	<script data-key={localeKey} data-locales={locales.join(' ')} data-fallback={defaultLocale}>
	const { key, locales, fallback } = document.currentScript.dataset;
	let saved;
	try {
		saved = localStorage.getItem(key);
	} catch {}
	location.replace(`/${locales.split(' ').includes(saved) ? saved : fallback}`);
	</script>
	<noscript><meta http-equiv="refresh" content="0;url=/{defaultLocale}"></noscript>
</svelte:head>

<!-- Also how the build finds the pages to prerender. -->
<a href="/{defaultLocale}">Documentation</a>

<!-- Shown when a page doesn't exist in the reader's language. -->
<script lang="ts">
import type { Locale } from '#lib/i18n.ts';

/** `locale` is the language the reader chose, not the language of the page shown. */
let { locale }: { locale: Locale } = $props();

const messages: Record<Locale, { title: string; text: string }> = {
	en: {
		title: 'Not translated yet',
		text: 'This page is not available in English yet, so it is shown in another language.'
	},
	no: {
		title: 'Ikke oversatt ennå',
		text: 'Denne siden finnes ikke på norsk ennå, så den vises på engelsk.'
	}
};
</script>

<aside class="mx-auto mt-6 max-w-[80ch] px-6" lang={locale} aria-label={messages[locale].title}>
	<div class="alert alert-soft alert-warning">
		<div>
			<p class="font-semibold">{messages[locale].title}</p>
			<p class="mt-1 text-base-content">{messages[locale].text}</p>
		</div>
	</div>
</aside>

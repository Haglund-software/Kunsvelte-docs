<script lang="ts">
import { afterNavigate } from '$app/navigation';
import LanguageSwitcher from '../../components/docs/LanguageSwitcher.svelte';
import ThemeSwitcher from '../../components/docs/ThemeSwitcher.svelte';
import Sidebar from '../../components/docs/Sidebar.svelte';
import { localeKey } from '#lib/i18n.ts';
import type { LayoutProps } from './$types';

let { data, children }: LayoutProps = $props();

// The sidebar is behind a button on narrow screens.
let open = $state(false);
afterNavigate(() => {
	open = false;
	// Remembered for the redirect from `/`.
	localStorage.setItem(localeKey, data.locale);
});

const menu = $derived(data.locale === 'no' ? 'Meny' : 'Menu');
const languageLabel = $derived(data.locale === 'no' ? 'Språk' : 'Language');
</script>

<div class="mx-auto max-w-7xl lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-6">
	<div class="p-6">
		<button
			class="btn btn-sm lg:hidden"
			type="button"
			aria-expanded={open}
			aria-controls="sidebar"
			onclick={() => (open = !open)}
		>
			{menu}
		</button>
		<div id="sidebar" class={['mt-4 lg:mt-0 lg:block', !open && 'hidden']}>
			<LanguageSwitcher current={data.locale} label={languageLabel} />
			<ThemeSwitcher locale={data.locale} />
			<Sidebar sections={data.sections} label={menu} />
		</div>
	</div>

	<main>
		{@render children()}
	</main>
</div>

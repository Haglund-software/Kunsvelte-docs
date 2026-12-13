import { svelteDevtools } from '@sveltejs/vite-devtools-svelte';
import tailwindcss from '@tailwindcss/vite';
import { enhancedImages } from '@sveltejs/enhanced-img';
import { page_data } from '@mdsvex/plugin-page-data';
import { external_links } from '@mdsvex/plugin-external-links';
import { toc } from '@mdsvex/plugin-toc';
import { anchors } from '@mdsvex/plugin-anchors';
import { figures } from '@mdsvex/plugin-figures';
import { code_blocks } from '@mdsvex/plugin-code-blocks';
import { mdsvex } from 'mdsvex';
import adapter from '@sveltejs/adapter-auto';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { mdx_auto_import } from './src/components/mdx/auto-import.ts';

export default defineConfig({
	// content/ is outside src/, so the dev server must be allowed to serve it
	server: { fs: { allow: ['content'] } },
	resolve: { alias: { '@assets': '/content/assets' } },
	plugins: [
		// svelteDevtools(),
		tailwindcss(),
		enhancedImages(),
		mdx_auto_import(),
		mdsvex({
			extensions: ['.svx', '.mdx'],
			components: './src/components/mdx/elements.ts',
			heading_ids: true,
			unwrap_images: true,
			plugins: [code_blocks(), figures(), anchors(), toc(), external_links(), page_data()]
		}),

		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			// adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
			// If your environment is not supported, or you settled on a specific environment, switch out the adapter.
			// See https://svelte.dev/docs/kit/adapters for more information about adapters.
			adapter: adapter()
		})
	],
	devtools: { apply: 'serve', clientAuth: true, enabled: false }
});

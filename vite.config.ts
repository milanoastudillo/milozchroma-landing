import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			// Prerenders the whole site to static files so it can be hosted on GitHub Pages.
			adapter: adapter(),

			// GitHub Pages serves project sites from /<repo-name>, so the base path must match
			// the repo name in production. Set BASE_PATH in the deploy workflow; empty locally.
			paths: {
				base: (process.env.BASE_PATH as `/${string}` | undefined) ?? ''
			}
		})
	]
});

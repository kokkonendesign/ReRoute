import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),
	kit: {
		// Single-page app: `npm run build` writes static files to build/,
		// which any web server (or FastAPI's StaticFiles) can serve.
		adapter: adapter({ fallback: 'index.html' })
	}
};

export default config;

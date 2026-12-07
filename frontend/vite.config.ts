import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [sveltekit()],
	server: {
		port: 5173,
		// In development, /api/* and /health go to the FastAPI back end (backend/main.py).
		proxy: {
			'/api': { target: process.env.API_URL ?? 'http://127.0.0.1:8000', changeOrigin: true },
			'/health': { target: process.env.API_URL ?? 'http://127.0.0.1:8000', changeOrigin: true }
		}
	}
});

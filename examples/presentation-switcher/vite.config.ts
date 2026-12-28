import { defineConfig } from 'vite';

export default defineConfig({
	// Never inline assets as `data:` URLs: GlyphZ loads manifests and images only from the page's own
	// origin, and a strict policy refuses `data:` fetches.
	build: { assetsInlineLimit: 0, target: 'es2023' },
	worker: { format: 'es' },
});

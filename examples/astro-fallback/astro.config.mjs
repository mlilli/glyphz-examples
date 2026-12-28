import { defineConfig } from 'astro/config';

// Stylesheets stay files rather than inline <style> tags, so the page runs under a policy with no
// 'unsafe-inline', and assets are never inlined as `data:` URLs, because GlyphZ loads manifests and images
// only from the page's own origin. The scene worker is an ES module, so it can import the engine like the page does.
export default defineConfig({
	build: { inlineStylesheets: 'never' },
	vite: { build: { assetsInlineLimit: 0 }, worker: { format: 'es' } },
});

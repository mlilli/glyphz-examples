/**
 * The examples are checked as a visitor meets them: each built site is served with a strict Content
 * Security Policy and opened in a real headless Chromium through Playwright. Locally it uses the installed
 * Google Chrome; CI installs Playwright's Chromium. Run `pnpm build` first.
 */
import { defineConfig } from 'vitest/config';

export default defineConfig({
	test: {
		environment: 'node',
		hookTimeout: 60_000,
		include: ['tests/**/*.test.ts'],
		testTimeout: 60_000,
	},
});

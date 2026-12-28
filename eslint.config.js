/**
 * eslint.config.js
 * Location: repository root
 *
 * The engine's own style rules (`base`) for everything, its browser tier for the example apps, which run
 * on the page, and Node for the scripts and tests.
 */
import { includeIgnoreFile } from '@eslint/config-helpers';
import { base, browser } from '@glyphz/eslint/config';
import { fileURLToPath } from 'node:url';

const gitignorePath = fileURLToPath(new URL('./.gitignore', import.meta.url));

export default [
	includeIgnoreFile(gitignorePath),
	{ ignores: ['**/.astro/**'] },
	...base,
	...browser.map((entry) => ({ ...entry, files: ['examples/*/src/**/*.ts'] })),
];

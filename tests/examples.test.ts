/**
 * Every example, built and served under a strict policy, opened in headless Chromium: the scene starts in
 * its worker with no errors or policy reports, and each page keeps working without the scene.
 */

import { resolve } from 'node:path';
import { type Browser, type BrowserContextOptions, chromium, type Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

import { serve, type StaticSite } from './server.ts';

const dist = (example: string): string => resolve(import.meta.dirname, '../examples', example, 'dist');

let browser: Browser;

beforeAll(async () => {
	browser = await chromium.launch(process.env['CI'] === undefined ? { channel: 'chrome' } : {});
});

afterAll(async () => {
	await browser.close();
});

/** Open a page and collect every console error, uncaught exception and policy report on it. */
const open = async (url: string, options: BrowserContextOptions = {}): Promise<{ readonly page: Page; readonly problems: string[] }> => {
	const context = await browser.newContext(options);
	const page = await context.newPage();
	const problems: string[] = [];

	page.on('console', (message) => {
		if (message.type() === 'error') {
			problems.push(message.text());
		}
	});
	page.on('pageerror', (error) => problems.push(error.message));
	await page.goto(url);

	return { page, problems };
};

describe.each(['vite-basic', 'presentation-switcher', 'astro-fallback'])('%s', (example) => {
	let site: StaticSite;

	beforeAll(async () => {
		site = await serve(dist(example));
	});

	afterAll(async () => {
		await site.close();
	});

	it('starts its scene in a module worker under a strict policy', async () => {
		const { page, problems } = await open(`${site.origin}/`);
		const ready = example === 'astro-fallback' ? '.hero[data-glyphz="ready"]' : 'html[data-glyphz-state="running"]';

		await page.waitForSelector(ready);
		expect(await page.evaluate(() => performance.getEntriesByType('resource').some((entry) => entry.name.includes('glyphz.worker')))).toBe(true);
		expect(problems).toEqual([]);
		await page.context().close();
	});
});

describe('vite-basic', () => {
	let site: StaticSite;

	beforeAll(async () => {
		site = await serve(dist('vite-basic'));
	});

	afterAll(async () => {
		await site.close();
	});

	it('pauses and resumes from its button', async () => {
		const { page } = await open(`${site.origin}/`);

		await page.waitForSelector('html[data-glyphz-state="running"]');
		await expect.poll(async () => page.textContent('#status')).toBe('Running on the worker.');
		await page.getByRole('button', { name: 'Pause' }).click();
		expect(await page.getAttribute('#pause', 'aria-pressed')).toBe('true');
		await page.getByRole('button', { name: 'Resume' }).click();
		expect(await page.getAttribute('#pause', 'aria-pressed')).toBe('false');
		await page.context().close();
	});

	it('shows a still frame under reduced motion', async () => {
		const { page } = await open(`${site.origin}/`, { reducedMotion: 'reduce' });

		await page.waitForSelector('html[data-glyphz-state="still"]');
		await page.context().close();
	});
});

describe('presentation-switcher', () => {
	let site: StaticSite;

	beforeAll(async () => {
		site = await serve(dist('presentation-switcher'));
	});

	afterAll(async () => {
		await site.close();
	});

	it('switches through all seven presentations', async () => {
		const { page, problems } = await open(`${site.origin}/`);

		await page.waitForSelector('html[data-glyphz-state="running"]');
		for (const id of ['ascii', 'binary', 'braille', 'pixel', 'custom', 'unfiltered', 'ansi']) {
			await page.check(`input[value="${id}"]`);
			await page.waitForSelector(`html[data-glyphz-presentation="${id}"]`);
		}
		expect(problems).toEqual([]);
		await page.context().close();
	});
});

describe('astro-fallback', () => {
	let site: StaticSite;

	beforeAll(async () => {
		site = await serve(dist('astro-fallback'));
	});

	afterAll(async () => {
		await site.close();
	});

	it('hides the still and shows the pause button once the scene is ready', async () => {
		const { page } = await open(`${site.origin}/`);

		await page.waitForSelector('.hero[data-glyphz="ready"]');
		expect(await page.isVisible('.hero__still')).toBe(false);
		expect(await page.isVisible('.hero__pause')).toBe(true);
		await page.context().close();
	});

	it('keeps the still, and no pause button, without JavaScript', async () => {
		const { page } = await open(`${site.origin}/`, { javaScriptEnabled: false });

		expect(await page.isVisible('.hero__still')).toBe(true);
		expect(await page.isVisible('.hero__pause')).toBe(false);
		expect(await page.textContent('h1')).toBe('Night ridge');
		await page.context().close();
	});

	it('keeps the still when the scene cannot start', async () => {
		const context = await browser.newContext();

		await context.route('**/*.json', async (route) => route.abort());
		const page = await context.newPage();

		await page.goto(`${site.origin}/`);
		await page.waitForSelector('.hero[data-glyphz="fallback"]');
		expect(await page.isVisible('.hero__still')).toBe(true);
		await context.close();
	});
});

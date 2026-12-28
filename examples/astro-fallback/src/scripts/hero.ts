/**
 * Start the hero's scene once the page has settled, show it when its first frame is ready, and put the
 * still back if it fails. The still never leaves the page; it is only hidden while the scene runs.
 */

import manifestUrl from '@glyphz-examples/scenes/night-ridge.json?url';
import { type GlyphZHandle, mount } from '@glyphz/browser';

import { createDefinitions } from '../definitions.js';

const hero = document.querySelector<HTMLElement>('.hero');
const canvas = hero?.querySelector<HTMLCanvasElement>('.hero__scene') ?? null;
const pause = hero?.querySelector<HTMLButtonElement>('.hero__pause') ?? null;

const afterPageSettles = (callback: () => void): void => {
	const whenIdle = (): void => {
		if ('requestIdleCallback' in window) {
			window.requestIdleCallback(callback, { timeout: 2000 });
		} else {
			setTimeout(callback, 200);
		}
	};

	if (document.readyState === 'complete') {
		whenIdle();
	} else {
		window.addEventListener('load', whenIdle, { once: true });
	}
};

const start = (heroElement: HTMLElement, canvasElement: HTMLCanvasElement, pauseButton: HTMLButtonElement): GlyphZHandle => {
	const handle = mount(canvasElement, {
		definitions: createDefinitions(),
		execution: { createWorker: () => new Worker(new URL('../glyphz.worker.ts', import.meta.url), { type: 'module' }) },
		manifest: new URL(manifestUrl, location.href),
		// Any fixed seed: the same seed always gives the same frames.
		seed: 1982,
	});

	heroElement.dataset['glyphz'] = 'loading';
	handle.ready.then(
		() => {
			heroElement.dataset['glyphz'] = 'ready';
			pauseButton.hidden = false;
		},
		() => {
			heroElement.dataset['glyphz'] = 'fallback';
		},
	);

	pauseButton.addEventListener('click', () => {
		const isPaused = pauseButton.getAttribute('aria-pressed') === 'true';

		if (isPaused) {
			handle.resume();
		} else {
			handle.pause();
		}
		pauseButton.setAttribute('aria-pressed', String(!isPaused));
		pauseButton.textContent = isPaused ? 'Pause' : 'Resume';
	});

	return handle;
};

if (hero !== null && canvas !== null && pause !== null) {
	afterPageSettles(() => {
		const handle = start(hero, canvas, pause);

		// Astro view transitions replace the page without unloading it, so dispose on both.
		document.addEventListener('astro:before-swap', () => handle.dispose(), { once: true });
		window.addEventListener('pagehide', () => handle.dispose(), { once: true });
	});
}

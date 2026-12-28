/** Mount the scene, report its state, and wire the pause button. */

import manifestUrl from '@glyphz-examples/scenes/night-ridge.json?url';
import { mount } from '@glyphz/browser';

import { createDefinitions } from './definitions.js';

const canvas = document.querySelector<HTMLCanvasElement>('#scene');
const pause = document.querySelector<HTMLButtonElement>('#pause');
const status = document.querySelector<HTMLElement>('#status');

if (canvas === null || pause === null || status === null) {
	throw new Error('The page is missing its canvas, pause button or status line.');
}

const handle = mount(canvas, {
	definitions: createDefinitions(),
	execution: { createWorker: () => new Worker(new URL('./glyphz.worker.ts', import.meta.url), { type: 'module' }) },
	manifest: new URL(manifestUrl, location.href),
	// Any fixed seed: the same seed always gives the same frames.
	seed: 1982,
});

document.documentElement.dataset['glyphzState'] = handle.state;

handle.ready.then(
	() => {
		document.documentElement.dataset['glyphzState'] = handle.state;
		status.textContent = `Running on the ${handle.executionPath === 'worker' ? 'worker' : 'main thread'}.`;
	},
	(error: unknown) => {
		document.documentElement.dataset['glyphzState'] = 'error';
		status.textContent = `The scene could not start: ${error instanceof Error ? error.message : String(error)}`;
	},
);

pause.addEventListener('click', () => {
	const isPaused = pause.getAttribute('aria-pressed') === 'true';

	if (isPaused) {
		handle.resume();
	} else {
		handle.pause();
	}
	pause.setAttribute('aria-pressed', String(!isPaused));
	pause.textContent = isPaused ? 'Pause' : 'Resume';
});

window.addEventListener('pagehide', () => {
	handle.dispose();
});

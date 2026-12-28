/** Mount the test card, then let the radio buttons switch its presentation live. */

import manifestUrl from '@glyphz-examples/scenes/test-card.json?url';
import { mount } from '@glyphz/browser';

import { createDefinitions } from './definitions.js';
import { PRESENTATIONS } from './presentations.js';

const canvas = document.querySelector<HTMLCanvasElement>('#scene');
const fieldset = document.querySelector<HTMLFieldSetElement>('#presentations');
const status = document.querySelector<HTMLElement>('#status');

if (canvas === null || fieldset === null || status === null) {
	throw new Error('The page is missing its canvas, presentation list or status line.');
}

for (const [index, presentation] of PRESENTATIONS.entries()) {
	const label = document.createElement('label');
	const input = document.createElement('input');

	input.type = 'radio';
	input.name = 'presentation';
	input.value = presentation.id;
	input.checked = index === 0;
	label.append(input, ` ${presentation.label}`);
	fieldset.append(label);
}

const handle = mount(canvas, {
	definitions: createDefinitions(),
	execution: { createWorker: () => new Worker(new URL('./glyphz.worker.ts', import.meta.url), { type: 'module' }) },
	manifest: new URL(manifestUrl, location.href),
	// Any fixed seed: the same seed always gives the same frames.
	seed: 1982,
});

const setState = (state: string): void => {
	document.documentElement.dataset['glyphzState'] = state;
};

setState(handle.state);

handle.ready.then(
	() => {
		setState(handle.state);
		fieldset.disabled = false;
	},
	(error: unknown) => {
		setState('error');
		status.textContent = `The scene could not start: ${error instanceof Error ? error.message : String(error)}`;
	},
);

fieldset.addEventListener('change', (event) => {
	const chosen = PRESENTATIONS.find((presentation) => presentation.id === (event.target as HTMLInputElement).value);

	if (chosen === undefined) {
		return;
	}
	handle.setRendering(chosen.rendering).then(
		() => {
			document.documentElement.dataset['glyphzPresentation'] = chosen.id;
			status.textContent = `Showing ${chosen.label}.`;
		},
		(error: unknown) => {
			status.textContent = `That presentation could not be applied: ${error instanceof Error ? error.message : String(error)}`;
		},
	);
});

window.addEventListener('pagehide', () => {
	handle.dispose();
});

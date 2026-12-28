/**
 * Render a still of each reference scene with the engine itself, in Node, and write it to
 * `shared/scenes/stills/`. The still is the scene's reduced-motion frame, so it matches what a visitor who
 * prefers less motion sees. Every reference scene uses ANSI quadrant cells, which this draws directly.
 *
 * CI runs this and fails if a committed still is out of date.
 */

import { GlyphZBehaviorRegistry, type GlyphZCellBuffer, GlyphZScene } from '@glyphz/core';
import { GLYPHZ_BUILT_IN_BEHAVIORS } from '@glyphz/core/behaviors';
import { GLYPHZ_ANSI_STRATEGY } from '@glyphz/core/renderers/ansi';
import { parseManifest } from '@glyphz/schema';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { encodePng } from './png.ts';

const SCENES = resolve(import.meta.dirname, '../shared/scenes');
const SCALE = 3;

/** Draw each cell as 2 × 2 quadrants, each `SCALE` pixels square: the foreground where the mask bit is set. */
const rasterize = (frame: GlyphZCellBuffer): { readonly height: number; readonly rgb: Uint8Array; readonly width: number } => {
	const width = frame.columns * 2 * SCALE;
	const height = frame.rows * 2 * SCALE;
	const rgb = new Uint8Array(width * height * 3);

	for (let y = 0; y < height; y += 1) {
		const sampleY = Math.floor(y / SCALE);

		for (let x = 0; x < width; x += 1) {
			const sampleX = Math.floor(x / SCALE);
			const cell = (sampleY >>> 1) * frame.columns + (sampleX >>> 1);
			const quadrant = ((sampleY & 1) << 1) | (sampleX & 1);
			const isForeground = (((frame.glyphIndices[cell] as number) >>> quadrant) & 1) === 1;
			const color = (isForeground ? frame.foregroundColors[cell] : frame.backgroundColors[cell]) as number;
			const offset = (y * width + x) * 3;

			rgb[offset] = (color >>> 16) & 0xff;
			rgb[offset + 1] = (color >>> 8) & 0xff;
			rgb[offset + 2] = color & 0xff;
		}
	}

	return { height, rgb, width };
};

for (const name of ['night-ridge', 'storm-signal', 'test-card']) {
	const manifest = parseManifest(JSON.parse(readFileSync(resolve(SCENES, `${name}.json`), 'utf8')));
	const scene = new GlyphZScene(manifest, {
		behaviors: new GlyphZBehaviorRegistry(GLYPHZ_BUILT_IN_BEHAVIORS),
		reducedMotion: true,
		seed: 1982,
		strategies: [GLYPHZ_ANSI_STRATEGY],
	});
	const { height, rgb, width } = rasterize(scene.render(scene.createCellBuffer(scene.columnsAt())));

	writeFileSync(resolve(SCENES, `stills/${name}.png`), encodePng(width, height, rgb));
	process.stdout.write(`stills/${name}.png  ${String(width)} × ${String(height)}\n`);
}

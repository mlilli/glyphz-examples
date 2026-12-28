/**
 * What this page runs scenes with, on the page and in its worker: the built-in behaviors and all seven
 * rendering strategies, because `setRendering` can only switch among the strategies a scene was given.
 */

import { GlyphZBehaviorRegistry } from '@glyphz/core';
import { GLYPHZ_BUILT_IN_BEHAVIORS } from '@glyphz/core/behaviors';
import { GLYPHZ_ANSI_STRATEGY } from '@glyphz/core/renderers/ansi';
import { GLYPHZ_ASCII_STRATEGY } from '@glyphz/core/renderers/ascii';
import { GLYPHZ_BINARY_STRATEGY } from '@glyphz/core/renderers/binary';
import { GLYPHZ_BRAILLE_STRATEGY } from '@glyphz/core/renderers/braille';
import { GLYPHZ_CUSTOM_STRATEGY } from '@glyphz/core/renderers/custom';
import { GLYPHZ_PIXEL_STRATEGY } from '@glyphz/core/renderers/pixel';
import { GLYPHZ_UNFILTERED_STRATEGY } from '@glyphz/core/renderers/unfiltered';

export const createDefinitions = () => ({
	behaviors: new GlyphZBehaviorRegistry(GLYPHZ_BUILT_IN_BEHAVIORS),
	strategies: [
		GLYPHZ_ANSI_STRATEGY,
		GLYPHZ_ASCII_STRATEGY,
		GLYPHZ_BINARY_STRATEGY,
		GLYPHZ_BRAILLE_STRATEGY,
		GLYPHZ_PIXEL_STRATEGY,
		GLYPHZ_CUSTOM_STRATEGY,
		GLYPHZ_UNFILTERED_STRATEGY,
	],
});

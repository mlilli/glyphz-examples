/**
 * What this page runs scenes with, imported by both the page and its worker so the two threads always
 * agree: the built-in behaviors and the one rendering strategy the scene uses.
 */

import { GlyphZBehaviorRegistry } from '@glyphz/core';
import { GLYPHZ_BUILT_IN_BEHAVIORS } from '@glyphz/core/behaviors';
import { GLYPHZ_ANSI_STRATEGY } from '@glyphz/core/renderers/ansi';

export const createDefinitions = () => ({
	behaviors: new GlyphZBehaviorRegistry(GLYPHZ_BUILT_IN_BEHAVIORS),
	strategies: [GLYPHZ_ANSI_STRATEGY],
});

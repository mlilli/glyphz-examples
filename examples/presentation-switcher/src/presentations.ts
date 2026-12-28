/** The seven presentations, each with the mapping that suits it, in the order the page lists them. */

import type { GlyphZRenderingOverrides } from '@glyphz/schema';

export interface Presentation {
	readonly id: string;
	readonly label: string;
	readonly rendering: GlyphZRenderingOverrides;
}

export const PRESENTATIONS: readonly Presentation[] = [
	{ id: 'ansi', label: 'ANSI quadrant blocks', rendering: { mapping: 'quadrant', presentation: 'ansi' } },
	{ id: 'ascii', label: 'ASCII, matched to shape', rendering: { mapping: 'spatial', presentation: 'ascii' } },
	{ id: 'binary', label: 'Binary digits', rendering: { mapping: 'bits', presentation: 'binary' } },
	{ id: 'braille', label: 'Braille dots', rendering: { mapping: 'dots', presentation: 'braille' } },
	{ id: 'pixel', label: 'Pixel art', rendering: { mapping: 'nearest', presentation: 'pixel' } },
	{ id: 'custom', label: 'Halftone glyphs', rendering: { mapping: 'ramp', presentation: 'custom' } },
	{ id: 'unfiltered', label: 'Unfiltered color', rendering: { presentation: 'unfiltered' } },
];

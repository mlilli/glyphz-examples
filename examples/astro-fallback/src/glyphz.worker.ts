/** The page's scene worker. It is this site's own module, so it needs no `blob:` worker source. */

import { serveGlyphZWorker } from '@glyphz/worker';

import { createDefinitions } from './definitions.js';

serveGlyphZWorker(self, createDefinitions());

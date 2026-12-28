/**
 * A static file server for a built example, sending the strictest policy GlyphZ needs: everything from
 * the page's own origin, no inline script or style, no `eval`, no `blob:` workers.
 */

import type { AddressInfo } from 'node:net';

import { readFile } from 'node:fs/promises';
import { createServer, type Server } from 'node:http';
import { extname, join, normalize, sep } from 'node:path';

export const STRICT_POLICY = "default-src 'self'; script-src 'self'; worker-src 'self'; style-src 'self'; img-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'none'";

const TYPES: Readonly<Record<string, string>> = {
	'.css': 'text/css; charset=utf-8',
	'.html': 'text/html; charset=utf-8',
	'.js': 'text/javascript; charset=utf-8',
	'.json': 'application/json; charset=utf-8',
	'.png': 'image/png',
	'.svg': 'image/svg+xml',
};

/** A running server and its origin. */
export interface StaticSite {
	readonly close: () => Promise<void>;
	readonly origin: string;
}

/**
 * Serve a directory on a free local port.
 *
 * @param root - The built site's directory
 * @returns The server's origin and a way to stop it
 */
export async function serve(root: string): Promise<StaticSite> {
	const server: Server = createServer((request, response) => {
		const path = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname);
		const file = normalize(join(root, path.endsWith('/') ? `${path}index.html` : path));

		if (!file.startsWith(root + sep)) {
			response.writeHead(403).end();

			return;
		}
		readFile(file).then(
			(body) => {
				response.writeHead(200, { 'Content-Security-Policy': STRICT_POLICY, 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' });
				response.end(body);
			},
			() => {
				response.writeHead(404).end();
			},
		);
	});

	await new Promise<void>((resolve) => {
		server.listen(0, '127.0.0.1', resolve);
	});

	return {
		close: async () =>
			new Promise<void>((resolve, reject) => {
				server.close((error) => {
					if (error === undefined) {
						resolve();
					} else {
						reject(error);
					}
				});
			}),
		origin: `http://127.0.0.1:${String((server.address() as AddressInfo).port)}`,
	};
}

/**
 * A minimal PNG writer for the reference stills: 8-bit RGB, non-interlaced, no row filtering, so the
 * output depends only on the pixels. Node only (`node:zlib`).
 */

import { deflateSync } from 'node:zlib';

const SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const COLOR_TYPE_RGB = 2;

const CRC_TABLE = Uint32Array.from({ length: 256 }, (_, index) => {
	let value = index;

	for (let bit = 0; bit < 8; bit += 1) {
		value = (value & 1) === 1 ? 0xed_b8_83_20 ^ (value >>> 1) : value >>> 1;
	}

	return value >>> 0;
});

const crc32 = (bytes: Uint8Array): number => {
	let value = 0xff_ff_ff_ff;

	for (const byte of bytes) {
		value = (CRC_TABLE[(value ^ byte) & 0xff] as number) ^ (value >>> 8);
	}

	return (value ^ 0xff_ff_ff_ff) >>> 0;
};

const chunk = (type: string, data: Buffer): Buffer => {
	const length = Buffer.alloc(4);
	const typeAndData = Buffer.concat([Buffer.from(type, 'ascii'), data]);
	const checksum = Buffer.alloc(4);

	length.writeUInt32BE(data.length);
	checksum.writeUInt32BE(crc32(typeAndData));

	return Buffer.concat([length, typeAndData, checksum]);
};

/**
 * Encode RGB pixels as an 8-bit PNG.
 *
 * @param width - Width in pixels
 * @param height - Height in pixels
 * @param rgb - `width × height × 3` bytes, row-major
 * @returns The PNG file's bytes
 */
export function encodePng(width: number, height: number, rgb: Uint8Array): Buffer {
	const header = Buffer.alloc(13);
	const stride = width * 3;
	const rows = Buffer.alloc(height * (stride + 1));

	header.writeUInt32BE(width, 0);
	header.writeUInt32BE(height, 4);
	header[8] = 8;
	header[9] = COLOR_TYPE_RGB;

	for (let y = 0; y < height; y += 1) {
		rows.set(rgb.subarray(y * stride, (y + 1) * stride), y * (stride + 1) + 1);
	}

	return Buffer.concat([SIGNATURE, chunk('IHDR', header), chunk('IDAT', deflateSync(rows, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

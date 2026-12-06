// Sum up 6 December's world news in one image — entrypoint.
//
// The finished front page already exists as entry.png next to this file.
// This program copies it byte-for-byte into the output directory, so the
// entry ships exactly the image that was made.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here: string = dirname(fileURLToPath(import.meta.url));
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source: string = join(here, "entry.png");
const image: Buffer = readFileSync(source);

// A PNG file always starts with these eight bytes; refuse a corrupt or
// misnamed source instead of shipping it.
const pngMagic: Buffer = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!image.subarray(0, 8).equals(pngMagic)) {
  throw new Error(`${source} is not a PNG file`);
}

const target: string = join(outDir, "entry.png");
mkdirSync(outDir, { recursive: true });
writeFileSync(target, image);

// Read the copy back and check it byte-for-byte: the entry must ship
// exactly the image that was made, so a short or partial write must fail
// loudly instead of passing silently.
const written: Buffer = readFileSync(target);
if (!written.equals(image)) {
  throw new Error(`${target} does not match ${source}`);
}

console.log(`wrote entry.png (${image.length} bytes) to ${outDir}`);

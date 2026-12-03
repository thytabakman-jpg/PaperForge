#!/usr/bin/env node
import { createReadStream, createWriteStream } from 'node:fs';
import { readdir, rename, rm, stat } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { createBrotliCompress, createGzip, constants } from 'node:zlib';
import { pipeline } from 'node:stream/promises';
import { randomUUID } from 'node:crypto';

const extensions = new Set(['.wasm', '.whl', '.data', '.zip', '.json']);
const modes = new Set(['g', 'b', 'o', 'all']);

async function* originals(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* originals(path);
    else if (entry.isFile() && extensions.has(extname(path))) yield path;
  }
}

async function compress(source, suffix, encoder) {
  const target = source + suffix;
  const temporary = target + '.' + randomUUID() + '.tmp';
  try {
    await pipeline(createReadStream(source), encoder(), createWriteStream(temporary, { flags: 'wx' }));
    await rename(temporary, target);
  } finally {
    await rm(temporary, { force: true });
  }
}

async function main() {
  const mode = process.env.COMPRESSION_MODE || process.argv[2] || 'all';
  if (!modes.has(mode)) throw new Error('Invalid compression mode: ' + mode);
  for await (const source of originals('dist')) {
    if (mode === 'o') {
      await rm(source + '.gz', { force: true });
      await rm(source + '.br', { force: true });
      continue;
    }
    if ((await stat(source)).size < 1024) continue;
    if (mode === 'g' || mode === 'all') {
      await compress(source, '.gz', () => createGzip({ level: 9 }));
    }
    if (mode === 'b' || mode === 'all') {
      await compress(source, '.br', () => createBrotliCompress({
        params: { [constants.BROTLI_PARAM_QUALITY]: 11 },
      }));
    }
    // Remove an original only after its requested replacement has succeeded.
    // Standalone .gz/.br assets are never treated as generated sidecars.
    if (mode === 'g' || mode === 'b') {
      await rm(source + (mode === 'g' ? '.br' : '.gz'), { force: true });
      await rm(source);
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

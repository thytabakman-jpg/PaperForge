import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gunzipSync, brotliDecompressSync } from 'node:zlib';
import test from 'node:test';

const script = fileURLToPath(new URL('./compress-static-assets.mjs', import.meta.url));
const data = Buffer.from('paperforge fixture '.repeat(150));
function fixture(t) {
  const cwd = mkdtempSync(join(tmpdir(), 'paperforge-compress-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const dist = join(cwd, 'dist');
  mkdirSync(dist);
  const asset = join(dist, 'asset.json');
  const standalone = join(dist, 'engine.gz');
  writeFileSync(asset, data);
  writeFileSync(standalone, 'standalone asset');
  const run = (mode) => spawnSync(process.execPath, [script], {
    cwd, env: { ...process.env, COMPRESSION_MODE: mode }, encoding: 'utf8',
  });
  return { dist, asset, standalone, run };
}

for (const mode of ['g', 'b', 'all', 'o']) {
  test('compression mode ' + mode + ' preserves standalone assets', (t) => {
    const { asset, standalone, run } = fixture(t);
    if (mode === 'o') assert.equal(run('all').status, 0);
    const result = run(mode);
    assert.equal(result.status, 0, result.stderr);
    assert.equal(readFileSync(standalone, 'utf8'), 'standalone asset');
    assert.equal(existsSync(asset), mode === 'all' || mode === 'o');
    assert.equal(existsSync(asset + '.gz'), mode === 'g' || mode === 'all');
    assert.equal(existsSync(asset + '.br'), mode === 'b' || mode === 'all');
    if (existsSync(asset + '.gz')) assert.deepEqual(gunzipSync(readFileSync(asset + '.gz')), data);
    if (existsSync(asset + '.br')) assert.deepEqual(brotliDecompressSync(readFileSync(asset + '.br')), data);
  });
}

test('failed compression preserves original and removes temporary output', (t) => {
  const { asset, dist, run } = fixture(t);
  mkdirSync(asset + '.gz');
  assert.notEqual(run('g').status, 0);
  assert.deepEqual(readFileSync(asset), data);
  assert.equal(readdirSync(dist).some((name) => name.endsWith('.tmp')), false);
});

test('invalid mode fails without changing the original', (t) => {
  const { asset, run } = fixture(t);
  assert.notEqual(run('invalid').status, 0);
  assert.deepEqual(readFileSync(asset), data);
});

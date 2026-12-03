import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync, readFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { sharedPdfjsAssets } from './pdfjs-shared-assets.mjs';

const sha = (bytes) => createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex');
const relative = 'cmaps/example.bcmap';
const original = Buffer.from([0, 255, 42]);
const manifest = { [relative]: sha(original) };
const target = 'pdfjs-annotation-viewer/web/' + relative;
const source = 'pdfjs-viewer/' + relative;

function fixture(t, base = '/') {
  const dir = mkdtempSync(join(tmpdir(), 'paperforge-assets-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  mkdirSync(join(dir, 'pdfjs-viewer/cmaps'), { recursive: true });
  writeFileSync(join(dir, source), original);
  const plugin = sharedPdfjsAssets(manifest);
  plugin.configResolved({ publicDir: dir, base });
  return { dir, plugin };
}

test('build emits the original bytes at the original annotation URL', (t) => {
  const { plugin } = fixture(t);
  const emitted = [];
  plugin.generateBundle.call({ emitFile: (file) => emitted.push(file) });
  assert.deepEqual(emitted, [{ type: 'asset', fileName: target, source: original }]);
});

test('dev aliases preserve base paths and query strings', (t) => {
  const { plugin } = fixture(t, '/nested/');
  let middleware;
  plugin.configureServer({ middlewares: { use: (fn) => { middleware = fn; } } });
  const req = { url: '/nested/' + target + '?v=1' };
  let calls = 0;
  middleware(req, {}, () => { calls++; });
  assert.equal(req.url, '/nested/' + source + '?v=1');
  const unrelated = { url: '/nested/' + target + '.unknown' };
  middleware(unrelated, {}, () => { calls++; });
  assert.equal(unrelated.url, '/nested/' + target + '.unknown');
  assert.equal(calls, 2);
});

test('changed or missing shared source fails closed', (t) => {
  const { dir, plugin } = fixture(t);
  writeFileSync(join(dir, source), 'different');
  assert.throws(() => plugin.generateBundle.call({ emitFile() {} }), /asset changed/);
  rmSync(join(dir, source));
  assert.throws(() => plugin.configResolved({ publicDir: dir, base: '/' }), /ENOENT/);
});

test('rejects unsafe alias paths and malformed hashes', () => {
  assert.throws(() => sharedPdfjsAssets({ 'cmaps/../private': sha(original) }), /Invalid/);
  assert.throws(() => sharedPdfjsAssets({ [relative]: 'wrong' }), /Invalid/);
});

test('repository manifest preserves every retired source and licence', { skip: process.env.PAPERFORGE_FIXTURE_ONLY === '1' }, () => {
  const entries = JSON.parse(readFileSync(new URL('./pdfjs-shared-assets.json', import.meta.url), 'utf8'));
  assert.equal(Object.keys(entries).length, 246);
  const publicDir = new URL('../public/', import.meta.url);
  for (const [name, hash] of Object.entries(entries)) {
    assert.equal(sha(readFileSync(new URL('pdfjs-viewer/' + name, publicDir))), hash, name);
    assert.equal(existsSync(new URL('pdfjs-annotation-viewer/web/' + name, publicDir)), false, name);
  }
  for (const name of ['cmaps/LICENSE', 'standard_fonts/LICENSE_FOXIT', 'standard_fonts/LICENSE_LIBERATION']) {
    assert.ok(entries[name], name);
  }
});

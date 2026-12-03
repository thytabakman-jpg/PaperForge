import { test } from 'node:test';
import assert from 'node:assert/strict';
import fsp from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import storage from '../file-storage.cjs';

const { writeAtomic, saveUniquePdf } = storage;

async function folder(t) {
  const dir = await fsp.mkdtemp(join(tmpdir(), 'paperforge-storage-'));
  t.after(() => fsp.rm(dir, { recursive: true, force: true }));
  return dir;
}

async function verifyExports(dir, count) {
  const original = join(dir, 'Scan.pdf');
  await fsp.writeFile(original, 'original');
  const results = await Promise.all(
    Array.from({ length: count }, (_, i) =>
      saveUniquePdf(dir, 'Scan.pdf', Buffer.from(`export-${i}`))
    )
  );
  assert.equal(new Set(results.map((r) => r.name)).size, count);
  assert.equal(await fsp.readFile(original, 'utf8'), 'original');
  for (const [i, result] of results.entries()) {
    assert.equal(await fsp.readFile(result.path, 'utf8'), `export-${i}`);
  }
  assert.equal((await fsp.readdir(dir)).length, count + 1);
}

test('parallel exports preserve every PDF and the existing original', async (t) => {
  await verifyExports(await folder(t), 16);
});

test('exclusive-copy fallback also preserves concurrent exports', async (t) => {
  const dir = await folder(t);
  t.mock.method(fsp, 'link', async () => {
    throw Object.assign(new Error('links unsupported'), { code: 'ENOTSUP' });
  });
  await verifyExports(dir, 12);
});

test('an existing directory cannot be overwritten by an export', async (t) => {
  const dir = await folder(t);
  await fsp.mkdir(join(dir, 'Scan.pdf'));
  const result = await saveUniquePdf(dir, 'Scan.pdf', Buffer.from('new'));
  assert.equal(result.name, 'Scan (2).pdf');
  assert.ok((await fsp.stat(join(dir, 'Scan.pdf'))).isDirectory());
});

test('ordinary saves remain ordered and leave no staging files', async (t) => {
  const dir = await folder(t);
  const file = join(dir, 'Existing.pdf');
  await fsp.writeFile(file, 'original');
  await Promise.all([
    writeAtomic(file, Buffer.from('first')),
    writeAtomic(file, Buffer.from('second')),
  ]);
  assert.equal(await fsp.readFile(file, 'utf8'), 'second');
  assert.deepEqual(await fsp.readdir(dir), ['Existing.pdf']);
});

test('failed publication cleans up and does not hide permission failures', async (t) => {
  const dir = await folder(t);
  t.mock.method(fsp, 'link', async () => {
    throw Object.assign(new Error('denied'), { code: 'EACCES' });
  });
  await assert.rejects(saveUniquePdf(dir, 'Scan.pdf', Buffer.from('new')), {
    code: 'EACCES',
  });
  assert.deepEqual(await fsp.readdir(dir), []);
});

test('ordinary save can recover from a failed preceding save', async (t) => {
  const dir = await folder(t);
  const file = join(dir, 'Existing.pdf');
  const original = fsp.rename;
  let first = true;
  t.mock.method(fsp, 'rename', async (...args) => {
    if (first) {
      first = false;
      throw Object.assign(new Error('denied'), { code: 'EACCES' });
    }
    return original(...args);
  });
  const a = writeAtomic(file, Buffer.from('first'));
  const b = writeAtomic(file, Buffer.from('second'));
  await assert.rejects(a, { code: 'EACCES' });
  await b;
  assert.equal(await fsp.readFile(file, 'utf8'), 'second');
  assert.deepEqual(await fsp.readdir(dir), ['Existing.pdf']);
});

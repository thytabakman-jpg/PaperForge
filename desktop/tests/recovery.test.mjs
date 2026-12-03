import { test } from 'node:test';
import assert from 'node:assert/strict';
import fsp from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import recovery from '../recovery.cjs';

const { createRecoveryStore } = recovery;
const id = 'document-1';
async function fixture(t) {
  const dir = await fsp.mkdtemp(join(tmpdir(), 'paperforge-recovery-'));
  t.after(() => fsp.rm(dir, { recursive: true, force: true }));
  return { dir, store: createRecoveryStore(() => dir) };
}

test('discard ordered after a pending save cannot resurrect recovery', async (t) => {
  const { dir, store } = await fixture(t);
  const save = store.save(id, 'draft.pdf', Buffer.from('data'));
  const discard = store.remove(id);
  await Promise.all([save, discard]);
  assert.deepEqual(await fsp.readdir(dir), []);
  assert.deepEqual(await store.list(), []);
});

test('parallel saves retain matching latest PDF and name', async (t) => {
  const { store } = await fixture(t);
  await Promise.all([
    store.save(id, 'first.pdf', Buffer.from('first')),
    store.save(id, 'second.pdf', Buffer.from('second')),
  ]);
  assert.equal((await store.read(id)).toString(), 'second');
  assert.equal((await store.list())[0].name, 'second.pdf');
});

test('reads and lists wait for a pending save', async (t) => {
  const { store } = await fixture(t);
  const save = store.save(id, 'draft.pdf', Buffer.from('data'));
  assert.equal((await store.read(id)).toString(), 'data');
  assert.equal((await store.list())[0].id, id);
  await save;
});

test('pruning retains a recent pair and removes expired copies only', async (t) => {
  const { dir, store } = await fixture(t);
  await store.save(id, 'draft.pdf', Buffer.from('data'));
  await store.save('expired-1', 'old.pdf', Buffer.from('old'));
  const old = new Date(Date.now() - 15 * 86400000);
  for (const name of ['document-1.pdf', 'expired-1.pdf', 'expired-1.json']) {
    await fsp.utimes(join(dir, name), old, old);
  }
  await fsp.writeFile(join(dir, 'unrelated.txt'), 'keep');
  await fsp.utimes(join(dir, 'unrelated.txt'), old, old);
  await store.prune();
  assert.equal((await store.read(id)).toString(), 'data');
  assert.equal(await store.read('expired-1'), null);
  assert.equal(await fsp.readFile(join(dir, 'unrelated.txt'), 'utf8'), 'keep');
});

test('legacy copies reopen and incomplete copies are ignored', async (t) => {
  const { dir, store } = await fixture(t);
  await fsp.writeFile(join(dir, id + '.pdf'), 'legacy');
  await fsp.writeFile(join(dir, id + '.json'), JSON.stringify({ name: 'legacy.pdf', savedAt: 12 }));
  await fsp.writeFile(join(dir, 'partial-1.json'), '{}');
  assert.deepEqual(await store.list(), [{ id, name: 'legacy.pdf', savedAt: 12 }]);
});

test('invalid identifiers cannot access files outside recovery', async (t) => {
  const { dir, store } = await fixture(t);
  assert.equal(await store.save('../outside', 'bad.pdf', Buffer.from('bad')), false);
  assert.equal(await store.read('../outside'), null);
  await store.remove('../outside');
  assert.deepEqual(await fsp.readdir(dir), []);
});

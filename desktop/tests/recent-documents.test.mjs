import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { tmpdir } from 'node:os';
import recentModule from '../recent-documents.cjs';
const { createRecentDocuments, folderHints } = recentModule;

async function fixture(t, io = fs) {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const dir = await fsp.mkdtemp(path.join(tmpdir(), 'paperforge-recent-'));
  t.after(() => fsp.rm(dir, { recursive: true, force: true }));
  const lists = [];
  let removed = [];
  let cleared = 0;
  const app = {
    isPackaged: true, getPath: () => dir,
    getJumpListSettings: () => ({ removedItems: removed }),
    setJumpList: (list) => lists.push(list), clearRecentDocuments: () => { cleared++; },
  };
  const store = createRecentDocuments({ app, platform: 'win32', isPdfPath: (p) => p.endsWith('.pdf'), io });
  return { store, dir, lists, app, setRemoved: (r) => { removed = r; }, cleared: () => cleared };
}

test('same-named documents have distinguishing Windows folder hints', () => {
  assert.deepEqual(folderHints(['C:\\A\\Reports\\one.pdf', 'C:\\B\\Reports\\one.pdf', 'C:\\Other\\two.pdf'], path.win32), ['A', 'B', '']);
});

test('recent history retains legacy format, order, deduplication and limit', async (t) => {
  const { store, dir, lists } = await fixture(t);
  const file = path.join(dir, 'recent-files.json');
  await fsp.writeFile(file, JSON.stringify(['old.pdf', 123]));
  for (let i = 0; i < 35; i++) store.remember(`${i}.pdf`);
  store.remember('33.pdf');
  t.mock.timers.tick(1500);
  const persisted = JSON.parse(await fsp.readFile(file, 'utf8'));
  assert.equal(persisted.length, 30);
  assert.deepEqual(persisted.slice(0, 3), ['33.pdf', '34.pdf', '32.pdf']);
  assert.equal(lists.length, 1);
  assert.equal(lists[0][0].items.length, 10);
  assert.deepEqual(await fsp.readdir(dir), ['recent-files.json']);
});

test('clearing cancels both startup and pending history refresh', async (t) => {
  const { store, dir, lists, cleared } = await fixture(t);
  store.schedule(5000);
  store.remember('a.pdf');
  store.clear();
  t.mock.timers.tick(6000);
  assert.deepEqual(lists, [[]]);
  assert.equal(cleared(), 1);
  assert.equal(fs.existsSync(path.join(dir, 'recent-files.json')), false);
});

test('read-only history never reappears during the cleared session', async (t) => {
  const io = { ...fs, rmSync() { throw new Error('readonly'); }, writeFileSync() { throw new Error('readonly'); } };
  const { store, dir, lists } = await fixture(t, io);
  await fsp.writeFile(path.join(dir, 'recent-files.json'), JSON.stringify(['old.pdf']));
  store.refresh();
  assert.equal(lists[0][0].items[0].description, 'old.pdf');
  store.clear();
  store.refresh();
  assert.deepEqual(lists.slice(1), [[], []]);
});

test('Windows-removed items stay excluded; jump-list errors do not propagate', async (t) => {
  const { store, lists, setRemoved, app } = await fixture(t);
  store.remember('a.pdf');
  store.remember('b.pdf');
  setRemoved([{ args: '"b.pdf"' }]);
  t.mock.timers.tick(1500);
  assert.equal(lists[0][0].items.length, 1);
  assert.equal(lists[0][0].items[0].description, 'a.pdf');
  app.getJumpListSettings = () => { throw new Error('unavailable'); };
  assert.doesNotThrow(() => store.refresh());
});

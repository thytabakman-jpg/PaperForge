import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import fsp from 'node:fs/promises';
import { createHash } from 'node:crypto';
import monitorModule from '../file-monitor.cjs';
const { createFileMonitor, hashFile } = monitorModule;
const dir = join(tmpdir(), 'paperforge-monitor');
const a = join(dir, 'a.pdf');
const b = join(dir, 'b.pdf');
const other = join(dir, 'secret.pdf');

function fixture(t) {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const events = [];
  const handles = [];
  const allowed = new Set([a, b]);
  const monitor = createFileMonitor({
    isAllowed: (p) => allowed.has(p), onChange: (p) => events.push(p),
    watch: (_dir, _opts, notify) => {
      const handle = new EventEmitter();
      handle.notify = notify;
      handle.closed = false;
      handle.close = () => { handle.closed = true; };
      handles.push(handle);
      return handle;
    },
  });
  t.after(() => monitor.close());
  return { monitor, events, handles, allowed };
}

test('one folder watcher, authorized files only, debounced events', (t) => {
  const { monitor, events, handles } = fixture(t);
  monitor.setFiles([a, b, other]);
  assert.equal(handles.length, 1);
  handles[0].notify('rename', 'a.pdf');
  handles[0].notify('change', 'a.pdf');
  handles[0].notify('change', 'secret.pdf');
  t.mock.timers.tick(700);
  assert.deepEqual(events, [a]);
});

test('closing a tab cancels queued notifications even with another tab in the folder', (t) => {
  const { monitor, events, handles } = fixture(t);
  monitor.setFiles([a, b]);
  handles[0].notify('change', 'a.pdf');
  handles[0].notify('change', 'b.pdf');
  monitor.setFiles([b]);
  t.mock.timers.tick(700);
  assert.deepEqual(events, [b]);
  assert.equal(handles[0].closed, false);
});

test('closing the window cancels timers and ignores stale watcher callbacks', (t) => {
  const { monitor, events, handles } = fixture(t);
  monitor.setFiles([a]);
  handles[0].notify('change', 'a.pdf');
  monitor.close();
  monitor.setFiles([a]);
  handles[0].notify('change', 'a.pdf');
  handles[0].emit('error', new Error('stale'));
  handles[1].notify('change', 'a.pdf');
  t.mock.timers.tick(700);
  assert.deepEqual(events, [a]);
  assert.equal(handles[1].closed, false);
});

test('missing filenames trigger checks only for still-authorized open files', (t) => {
  const { monitor, events, handles, allowed } = fixture(t);
  monitor.setFiles([a, b]);
  handles[0].notify('rename', null);
  allowed.delete(a);
  t.mock.timers.tick(700);
  assert.deepEqual(events, [b]);
});

test('watcher error cancels pending notifications and permits resubscription', (t) => {
  const { monitor, events, handles } = fixture(t);
  monitor.setFiles([a]);
  handles[0].notify('change', 'a.pdf');
  handles[0].emit('error', new Error('lost folder'));
  t.mock.timers.tick(700);
  assert.deepEqual(events, []);
  monitor.setFiles([a]);
  assert.equal(handles.length, 2);
});

test('streamed fingerprint matches SHA-256, missing file rejects', async (t) => {
  const folder = await fsp.mkdtemp(join(tmpdir(), 'paperforge-hash-'));
  t.after(() => fsp.rm(folder, { recursive: true, force: true }));
  const file = join(folder, 'test.pdf');
  const bytes = Buffer.alloc(300000, 42);
  await fsp.writeFile(file, bytes);
  assert.equal(await hashFile(file), createHash('sha256').update(bytes).digest('hex'));
  await assert.rejects(hashFile(join(folder, 'missing.pdf')), { code: 'ENOENT' });
});

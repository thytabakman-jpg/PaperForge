/** Local crash-recovery storage. Authorization remains in the IPC controller. */
const fsp = require('node:fs/promises');
const path = require('node:path');
const { writeAtomic } = require('./file-storage.cjs');

const RECOVERY_MAX_AGE = 14 * 24 * 60 * 60 * 1000;
const isRecoveryId = (id) =>
  typeof id === 'string' && /^[A-Za-z0-9-]{8,64}$/.test(id);

function createRecoveryStore(directory) {
  const pending = new Map();
  const file = (id, ext) => path.join(directory(), `${id}.${ext}`);

  // Serialize the entire PDF/metadata transaction, not just the PDF write.
  function enqueue(id, work) {
    const next = (pending.get(id) ?? Promise.resolve()).then(work);
    const settled = next.catch(() => {});
    pending.set(id, settled);
    void settled.then(() => {
      if (pending.get(id) === settled) pending.delete(id);
    });
    return next;
  }

  async function ids() {
    const names = await fsp.readdir(directory()).catch(() => []);
    return [...new Set(names.flatMap((name) => {
      const match = /^([A-Za-z0-9-]{8,64})\.(pdf|json)$/.exec(name);
      return match ? [match[1]] : [];
    }))];
  }

  function save(id, name, data) {
    if (!isRecoveryId(id) || typeof name !== 'string') return Promise.resolve(false);
    return enqueue(id, async () => {
      await fsp.mkdir(directory(), { recursive: true });
      await writeAtomic(file(id, 'pdf'), data);
      await writeAtomic(file(id, 'json'), JSON.stringify({
        name: name.slice(0, 255), savedAt: Date.now(),
      }));
      return true;
    });
  }

  function read(id) {
    if (!isRecoveryId(id)) return Promise.resolve(null);
    return enqueue(id, () => fsp.readFile(file(id, 'pdf')).catch(() => null));
  }

  async function removeFiles(id) {
    await Promise.all(['pdf', 'json'].map((ext) => fsp.rm(file(id, ext), { force: true })));
  }

  function remove(id) {
    if (!isRecoveryId(id)) return Promise.resolve();
    return enqueue(id, () => removeFiles(id));
  }

  async function list() {
    const candidates = [...new Set([...(await ids()), ...pending.keys()])];
    const found = await Promise.all(candidates.map((id) => enqueue(id, async () => {
      try {
        const meta = JSON.parse(await fsp.readFile(file(id, 'json'), 'utf8'));
        await fsp.access(file(id, 'pdf'));
        return { id, name: String(meta.name || 'Untitled.pdf'), savedAt: Number(meta.savedAt) || 0 };
      } catch {
        return null;
      }
    })));
    return found.filter(Boolean).sort((a, b) => a.savedAt - b.savedAt);
  }

  async function prune(now = Date.now()) {
    await Promise.all((await ids()).map((id) => enqueue(id, async () => {
      const stamps = await Promise.all(['pdf', 'json'].map(async (ext) => {
        try {
          return (await fsp.stat(file(id, ext))).mtimeMs;
        } catch (err) {
          if (err.code === 'ENOENT') return 0;
          throw err;
        }
      }));
      // Retain the pair whenever either member is recent.
      if (now - Math.max(...stamps) > RECOVERY_MAX_AGE) await removeFiles(id);
    })));
  }

  return { save, read, remove, list, prune };
}

module.exports = { createRecoveryStore, isRecoveryId };

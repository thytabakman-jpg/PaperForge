/** Monitor authorized open files by folder, including atomic replacements. */
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { pathKey } = require('./file-storage.cjs');

function hashFile(filePath) {
  return new Promise((resolve, reject) => {
    const hash = crypto.createHash('sha256');
    fs.createReadStream(filePath)
      .on('error', reject)
      .on('data', (chunk) => hash.update(chunk))
      .on('end', () => resolve(hash.digest('hex')));
  });
}

function createFileMonitor({ isAllowed, onChange, watch = fs.watch, delay = 700 }) {
  const watchers = new Map();
  const timers = new Map();
  const nameKey = (name) => process.platform === 'linux' ? name : name.toLowerCase();

  function cancel(filePath) {
    clearTimeout(timers.get(filePath));
    timers.delete(filePath);
  }

  function stop(key, entry) {
    if (watchers.get(key) !== entry) return;
    watchers.delete(key);
    for (const filePath of entry.names.values()) cancel(filePath);
    entry.watcher.close();
  }

  function schedule(key, entry, filePath) {
    cancel(filePath);
    timers.set(filePath, setTimeout(() => {
      timers.delete(filePath);
      if (watchers.get(key) === entry &&
          entry.names.get(nameKey(path.basename(filePath))) === filePath &&
          isAllowed(filePath)) onChange(filePath);
    }, delay));
  }

  function setFiles(paths) {
    const wanted = new Map();
    for (const filePath of paths) {
      if (typeof filePath !== 'string' || !isAllowed(filePath)) continue;
      const dir = path.dirname(filePath);
      const key = pathKey(dir);
      if (!wanted.has(key)) wanted.set(key, { dir, names: new Map() });
      wanted.get(key).names.set(nameKey(path.basename(filePath)), filePath);
    }
    for (const [key, entry] of watchers) {
      if (!wanted.has(key)) stop(key, entry);
    }
    for (const [key, next] of wanted) {
      const existing = watchers.get(key);
      if (existing) {
        for (const [name, filePath] of existing.names) {
          if (next.names.get(name) !== filePath) cancel(filePath);
        }
        existing.names = next.names;
        continue;
      }
      const entry = { names: next.names, watcher: null };
      try {
        entry.watcher = watch(next.dir, { persistent: false }, (_event, name) => {
          if (watchers.get(key) !== entry) return;
          if (!name) {
            // Some filesystems omit the filename. The renderer checks hashes.
            for (const filePath of entry.names.values()) schedule(key, entry, filePath);
          } else {
            const filePath = entry.names.get(nameKey(String(name)));
            if (filePath) schedule(key, entry, filePath);
          }
        });
        watchers.set(key, entry);
        entry.watcher.on('error', () => stop(key, entry));
      } catch {
        stop(key, entry);
        // Folder gone or not watchable (some network drives).
      }
    }
  }

  return { setFiles, close: () => setFiles([]) };
}

module.exports = { createFileMonitor, hashFile };

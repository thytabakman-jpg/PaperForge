/** Local PDF persistence. The Electron main process retains authorization. */
const fs = require('node:fs');
const fsp = require('node:fs/promises');
const path = require('node:path');
const crypto = require('node:crypto');

const pathKey = (p) =>
  process.platform === 'win32'
    ? path.resolve(p).toLowerCase()
    : path.resolve(p);

const writing = new Map();

/** Stage and flush bytes beside the destination, then publish them. */
async function withStagedFile(dir, data, publish) {
  const tmp = path.join(
    dir,
    `.paperforge-${process.pid}-${crypto.randomBytes(16).toString('hex')}.tmp`
  );
  const handle = await fsp.open(tmp, 'wx');
  try {
    try {
      await handle.writeFile(Buffer.from(data));
      await handle.sync();
    } finally {
      await handle.close();
    }
    return await publish(tmp);
  } finally {
    await fsp.rm(tmp, { force: true });
  }
}

/** Explicit saves replace an authorized file atomically, in request order. */
function writeAtomic(filePath, data) {
  const key = pathKey(filePath);
  const run = () =>
    withStagedFile(path.dirname(filePath), data, (tmp) =>
      fsp.rename(tmp, filePath)
    );
  const next = (writing.get(key) ?? Promise.resolve()).then(run, run);
  const settled = next.catch(() => {});
  writing.set(key, settled);
  void settled.then(() => {
    if (writing.get(key) === settled) writing.delete(key);
  });
  return next;
}

const NO_HARD_LINK = new Set(['EPERM', 'ENOTSUP', 'EOPNOTSUPP', 'ENOSYS', 'EXDEV']);

/** New exports must never replace an existing file, even during concurrent
 *  exports or when another process creates the name. A hard link publishes
 *  the already-flushed file atomically. Volumes without hard links (e.g.
 *  exFAT) use exclusive copy instead; that fallback is not atomic. */
async function saveUniquePdf(dir, name, data) {
  const ext = path.extname(name);
  const base = name.slice(0, name.length - ext.length);
  return withStagedFile(dir, data, async (tmp) => {
    let link = true;
    for (let k = 1; ; k++) {
      const candidate = k === 1 ? name : `${base} (${k})${ext}`;
      const full = path.join(dir, candidate);
      try {
        if (link) {
          try {
            await fsp.link(tmp, full);
          } catch (err) {
            if (!NO_HARD_LINK.has(err.code)) throw err;
            link = false;
          }
        }
        if (!link) await fsp.copyFile(tmp, full, fs.constants.COPYFILE_EXCL);
        return { path: full, name: candidate };
      } catch (err) {
        if (err.code !== 'EEXIST') throw err;
      }
    }
  });
}

module.exports = { pathKey, writeAtomic, saveUniquePdf };

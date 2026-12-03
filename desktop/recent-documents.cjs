/** Recent document history and Windows taskbar integration. */
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { pathKey } = require('./file-storage.cjs');

/** Distinguish same-named documents using the fewest trailing folders. */
function folderHints(paths, pathApi = path) {
  const hints = paths.map(() => '');
  const groups = new Map();
  paths.forEach((p, i) => {
    const name = pathApi.basename(p).toLowerCase();
    groups.set(name, [...(groups.get(name) ?? []), i]);
  });
  for (const group of groups.values()) {
    if (group.length < 2) continue;
    const dirs = group.map((i) => pathApi.dirname(paths[i]).split(/[\\/]+/).filter(Boolean));
    let common = 0;
    while (dirs.every((d) => d.length > common) && dirs.every((d) =>
      d[d.length - 1 - common].toLowerCase() === dirs[0][dirs[0].length - 1 - common].toLowerCase())) common++;
    const trimmed = dirs.map((d) => d.slice(0, d.length - common));
    const tail = (d, n) => d.slice(-n).join(' › ').toLowerCase();
    group.forEach((i, g) => {
      const d = trimmed[g];
      let n = 1;
      while (n < d.length && trimmed.some((o, h) => h !== g && tail(o, n) === tail(d, n))) n++;
      hints[i] = d.slice(-n).join(' › ');
    });
  }
  return hints;
}

function createRecentDocuments({ app, isPdfPath, platform = process.platform, execPath = process.execPath, io = fs }) {
  let history;
  let refreshTimer;
  const recentFile = () => path.join(app.getPath('userData'), 'recent-files.json');
  const read = () => {
    if (history) return history;
    try {
      const list = JSON.parse(io.readFileSync(recentFile(), 'utf8'));
      history = Array.isArray(list) ? list.filter((p) => typeof p === 'string') : [];
    } catch {
      history = [];
    }
    return history;
  };

  function persist() {
    const file = recentFile();
    const tmp = `${file}.${crypto.randomBytes(16).toString('hex')}.tmp`;
    try {
      io.writeFileSync(tmp, JSON.stringify(history), { flag: 'wx' });
      io.renameSync(tmp, file);
    } catch {
      // Read-only profiles still retain the current session's history.
    } finally {
      try { io.rmSync(tmp, { force: true }); } catch { /* best effort */ }
    }
  }

  function refresh(list = read()) {
    if (platform !== 'win32' || !app.isPackaged) return;
    try {
      const removed = new Set((app.getJumpListSettings().removedItems ?? []).map((item) => item.args));
      const files = list.filter(isPdfPath).map((p) => ({ p, args: `"${p}"` }))
        .filter(({ args }) => !removed.has(args)).slice(0, 10);
      const hints = folderHints(files.map(({ p }) => p));
      const items = files.map(({ p, args }, i) => ({
        type: 'task', title: path.basename(p, path.extname(p)) + (hints[i] ? ` (${hints[i]})` : ''),
        description: p, program: execPath, args, iconPath: execPath, iconIndex: 0,
      }));
      // Never null: that restores Windows' own recent list.
      app.setJumpList(items.length ? [{ type: 'custom', name: 'Recent', items }] : []);
    } catch { /* taskbar integration is optional */ }
  }

  function schedule(delay) {
    clearTimeout(refreshTimer);
    refreshTimer = setTimeout(() => { refreshTimer = undefined; refresh(); }, delay);
  }

  function remember(filePath) {
    const key = pathKey(filePath);
    history = [filePath, ...read().filter((p) => pathKey(p) !== key)].slice(0, 30);
    persist();
    schedule(1500);
  }

  function clear() {
    clearTimeout(refreshTimer);
    refreshTimer = undefined;
    history = [];
    try { io.rmSync(recentFile(), { force: true }); } catch { persist(); }
    app.clearRecentDocuments();
    refresh([]);
  }

  return { remember, clear, refresh, schedule };
}

module.exports = { createRecentDocuments, folderHints };

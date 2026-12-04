/** Presentation-only labels shared by workspace tabs and recent documents. */
export function formatBytes(n: number) {
  if (!n) return '0 KB';
  const units = ['B', 'KB', 'MB', 'GB'];
  const i = Math.min(Math.floor(Math.log(n) / Math.log(1024)), 3);
  return `${(n / 1024 ** i).toFixed(i ? (n / 1024 ** i < 10 ? 1 : 0) : 0)} ${units[i]}`;
}

export function formatOpened(ts: number) {
  const d = new Date(ts);
  const today = new Date();
  if (d.toDateString() === today.toDateString()) {
    return `Today, ${d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}`;
  }
  return d.toLocaleDateString([], {
    month: 'short',
    day: 'numeric',
    year: d.getFullYear() === today.getFullYear() ? undefined : 'numeric',
  });
}

/**
 * Files with the same name in different folders ("Resume.pdf" from two job
 * folders) look alike. For each item, the end of its folder path that tells it
 * apart from the others with its name ("Globex", "Acme › Product Manager"),
 * leaving out folders they all share; '' for names that are unique.
 */
export function folderHints(items: { name: string; path?: string }[]): string[] {
  const hints = items.map(() => '');
  const groups = new Map<string, number[]>();
  items.forEach((it, i) => {
    if (!it.path) return;
    const k = it.name.toLowerCase();
    groups.set(k, [...(groups.get(k) ?? []), i]);
  });
  for (const group of groups.values()) {
    const dirs = group.map((i) => items[i].path!.split(/[\\/]/).slice(0, -1));
    const keys = dirs.map((d) => d.map((s) => s.toLowerCase()));
    if (new Set(keys.map((k) => k.join('/'))).size < 2) continue;
    // Folders at the end of every path ("…\Product Manager") don't help
    let common = 0;
    while (
      keys.every((k) => k.length > common) &&
      keys.every(
        (k) => k[k.length - 1 - common] === keys[0][keys[0].length - 1 - common]
      )
    )
      common++;
    dirs.forEach((d, j) => {
      const own = d.slice(0, d.length - common);
      const ownKey = keys[j].slice(0, keys[j].length - common);
      // The fewest folders (from the end) that no other file shares
      let n = 1;
      while (
        n < own.length &&
        keys.some(
          (k, o) =>
            o !== j &&
            k
              .slice(0, k.length - common)
              .slice(-n)
              .join('/') === ownKey.slice(-n).join('/')
        )
      )
        n++;
      hints[group[j]] = own.slice(-n).join(' › ');
    });
  }
  return hints;
}

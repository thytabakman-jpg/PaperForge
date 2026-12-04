/** Pure selection rules for zero-based thumbnail indices; no DOM or PDF dependencies. */
export function actionPages(tab: { pageSel?: ReadonlySet<number> }, page: number): number[] {
  return tab.pageSel?.has(page) && tab.pageSel.size > 1
    ? [...tab.pageSel].sort((a, b) => a - b)
    : [page];
}

export function selectPage(
  tab: { pageSel?: ReadonlySet<number>; pageAnchor?: number; page: { current: number } },
  page: number,
  e: { shiftKey: boolean; ctrlKey: boolean; metaKey: boolean }
): { selection: Set<number>; anchor?: number } {
  const current = (tab.page.current || 1) - 1;
  const sel = new Set(tab.pageSel ?? [current]);
  let anchor = tab.pageAnchor;
  if (e.shiftKey) {
    const from = anchor ?? current;
    const [a, b] = from < page ? [from, page] : [page, from];
    if (!(e.ctrlKey || e.metaKey)) sel.clear();
    for (let i = a; i <= b; i++) sel.add(i);
  } else {
    if (sel.has(page) && sel.size > 1) sel.delete(page);
    else sel.add(page);
    anchor = page;
  }
  return { selection: sel, anchor };
}

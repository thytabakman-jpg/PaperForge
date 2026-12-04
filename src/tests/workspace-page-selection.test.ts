import { describe, expect, it } from 'vitest';
import { actionPages, selectPage } from '../acro/page-selection';

const ctrl = { ctrlKey: true, shiftKey: false, metaKey: false };
const shift = { ctrlKey: false, shiftKey: true, metaKey: false };

describe('thumbnail selection rules', () => {
  it('targets the sorted selected pages only when the action originates in the selection', () => {
    const tab = { pageSel: new Set([5, 1, 3]) };
    expect(actionPages(tab, 3)).toEqual([1, 3, 5]);
    expect(actionPages(tab, 2)).toEqual([2]);
    expect(actionPages({}, 0)).toEqual([0]);
  });

  it('toggles pages without removing the last selection or mutating input', () => {
    const original = new Set([2, 4]);
    const tab = { page: { current: 3 }, pageSel: original };
    expect(selectPage(tab, 4, ctrl)).toEqual({ selection: new Set([2]), anchor: 4 });
    expect(original).toEqual(new Set([2, 4]));
    expect(selectPage({ page: { current: 3 } }, 2, ctrl).selection).toEqual(new Set([2]));
  });

  it('selects ranges in either direction and preserves selections with Ctrl/Cmd+Shift', () => {
    const tab = { page: { current: 3 }, pageAnchor: 4, pageSel: new Set([7]) };
    expect(selectPage(tab, 1, shift)).toEqual({ selection: new Set([1, 2, 3, 4]), anchor: 4 });
    expect(selectPage(tab, 6, { ...shift, metaKey: true }).selection).toEqual(new Set([7, 4, 5, 6]));
    expect(selectPage({ page: { current: 3 } }, 4, shift).selection).toEqual(new Set([2, 3, 4]));
  });
});

import { afterEach, describe, expect, it, vi } from 'vitest';
import { createViewPersistence } from '../acro/view-persistence';

afterEach(() => vi.useRealTimers());

describe('workspace view persistence', () => {
  it('coalesces notifications and saves the latest page and zoom after 800 ms', () => {
    vi.useFakeTimers();
    let current = 1;
    let zoom = 1;
    const write = vi.fn(async (_id: string, _patch: { view: { page: number; zoom: number } }) => {});
    const tracker = createViewPersistence({ zoom: () => zoom, pageInfo: () => ({ current }) }, write);
    const tab = { id: 'a', tracksView: true, recentId: 'recent-a' };
    tracker.noteView(tab);
    current = 4;
    zoom = 2;
    tracker.noteView(tab);
    vi.advanceTimersByTime(799);
    expect(write).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(write).toHaveBeenCalledExactlyOnceWith('recent-a', { view: { page: 4, zoom: 2 } });
  });

  it('flushes only pending saves and cancels the timer independently per tab', async () => {
    vi.useFakeTimers();
    const write = vi.fn(async (_id: string, _patch: { view: { page: number; zoom: number } }) => {});
    const tracker = createViewPersistence({ zoom: () => 1, pageInfo: () => ({ current: 3 }) }, write);
    const a = { id: 'a', tracksView: true, recentId: 'ra' };
    const b = { id: 'b', tracksView: true, recentId: 'rb' };
    tracker.noteView(a);
    tracker.noteView(b);
    await tracker.flushView(a);
    expect(tracker.flushView(a)).toBeUndefined();
    expect(write).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(800);
    expect(write.mock.calls).toEqual([['ra', { view: { page: 3, zoom: 1 } }], ['rb', { view: { page: 3, zoom: 1 } }]]);
  });

  it('does not persist an untracked or unavailable view', () => {
    vi.useFakeTimers();
    const write = vi.fn(async (_id: string, _patch: { view: { page: number; zoom: number } }) => {});
    const tracker = createViewPersistence({ zoom: () => null, pageInfo: () => null }, write);
    tracker.noteView({ id: 'a', recentId: 'ra' });
    tracker.noteView({ id: 'b', tracksView: true });
    tracker.noteView({ id: 'c', tracksView: true, recentId: 'rc' });
    vi.advanceTimersByTime(800);
    expect(write).not.toHaveBeenCalled();
  });
});

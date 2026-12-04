/** Owns pending view saves and their lifetime; the workspace supplies the viewer and storage. */
export interface TrackedView {
  id: string;
  tracksView?: boolean;
  recentId?: string;
}

interface ViewReader {
  zoom(id: string): number | null;
  pageInfo(id: string): { current: number } | null;
}

export function createViewPersistence(
  viewer: ViewReader,
  updateRecent: (id: string, patch: { view: { page: number; zoom: number } }) => Promise<void>
) {
  const viewTimers = new Map<string, ReturnType<typeof setTimeout>>();

  function saveView(tab: TrackedView): Promise<void> | undefined {
    const zoom = viewer.zoom(tab.id);
    const page = viewer.pageInfo(tab.id)?.current;
    if (!tab.tracksView || !tab.recentId || !zoom || !page) return undefined;
    return updateRecent(tab.recentId, { view: { page, zoom } });
  }

  /** At most every 800 ms while scrolling; read the latest view at save time. */
  function noteView(tab: TrackedView) {
    if (!tab.tracksView || !tab.recentId || viewTimers.has(tab.id)) return;
    viewTimers.set(
      tab.id,
      setTimeout(() => {
        viewTimers.delete(tab.id);
        void saveView(tab);
      }, 800)
    );
  }

  /** Save a pending change before the workspace closes the viewer. */
  function flushView(tab: TrackedView): Promise<void> | undefined {
    if (!viewTimers.has(tab.id)) return undefined;
    clearTimeout(viewTimers.get(tab.id));
    viewTimers.delete(tab.id);
    return saveView(tab);
  }

  return { noteView, flushView };
}

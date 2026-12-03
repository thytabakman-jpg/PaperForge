import { beforeEach, describe, expect, it, vi } from 'vitest';

const state = vi.hoisted(() => ({
  files: new Map<string, Uint8Array>(),
  unlinks: [] as string[],
  mode: 'ok',
  failOutputUnlink: false,
}));

vi.mock('../js/utils/helpers.js', () => ({
  initializeQpdf: async () => ({
    FS: {
      writeFile(path: string, bytes: Uint8Array) {
        state.files.set(path, new Uint8Array(bytes));
        if (state.mode === 'writefail') throw new Error('write failed');
      },
      readFile(path: string) {
        const bytes = state.files.get(path);
        if (!bytes) throw new Error('file missing');
        return bytes;
      },
      unlink(path: string) {
        state.unlinks.push(path);
        if (state.failOutputUnlink && path.endsWith('output.pdf'))
          throw new Error('unlink failed');
        state.files.delete(path);
      },
    },
    callMain(args: string[]) {
      if (state.mode === 'fail') throw new Error('engine failed');
      state.files.set(args[args.length - 1], state.files.get(args[0])!);
      if (state.mode === 'warning') throw new Error('repair warning');
    },
  }),
}));

import {
  removeUnreferencedObjects,
  repairPdfBytes,
  repairPdfBytesStrict,
} from '../js/utils/load-pdf-document.js';

beforeEach(() => {
  state.files.clear();
  state.unlinks.length = 0;
  state.mode = 'ok';
  state.failOutputUnlink = false;
});

describe('isolated qpdf repair operations', () => {
  it('never returns an earlier document after output cleanup and repair fail', async () => {
    state.failOutputUnlink = true;
    expect(await removeUnreferencedObjects(Uint8Array.of(11))).toEqual(Uint8Array.of(11));
    state.mode = 'fail';
    await expect(removeUnreferencedObjects(Uint8Array.of(22))).rejects.toThrow();
  });

  it('accepts fresh output even when qpdf reports a warning', async () => {
    state.mode = 'warning';
    expect(await removeUnreferencedObjects(Uint8Array.of(33))).toEqual(Uint8Array.of(33));
    expect(state.files.size).toBe(0);
  });

  it('attempts cleanup of both temporary paths after a partial write failure', async () => {
    state.mode = 'writefail';
    await expect(removeUnreferencedObjects(Uint8Array.of(44))).rejects.toThrow();
    expect(state.unlinks).toHaveLength(2);
    expect(state.files.size).toBe(0);
  });

  it('keeps overlapping operations independent', async () => {
    const results = await Promise.all([1, 2, 3].map((n) =>
      removeUnreferencedObjects(Uint8Array.of(n))
    ));
    expect(results.map((bytes) => bytes[0])).toEqual([1, 2, 3]);
    expect(new Set(state.unlinks).size).toBe(6);
    expect(state.files.size).toBe(0);
  });
});

describe('shared repair error policies', () => {
  it('keeps lenient repair and strict workflow behaviour distinct', async () => {
    state.mode = 'warning';
    expect(await repairPdfBytes(Uint8Array.of(51))).toEqual(Uint8Array.of(51));
    await expect(repairPdfBytesStrict(Uint8Array.of(52))).rejects.toThrow('repair warning');
    expect(state.files.size).toBe(0);
    state.mode = 'fail';
    expect(await repairPdfBytes(Uint8Array.of(53))).toBeNull();
    await expect(repairPdfBytesStrict(Uint8Array.of(54))).rejects.toThrow('engine failed');
  });

  it('preserves strict cleanup after a write failure', async () => {
    state.mode = 'writefail';
    await expect(repairPdfBytesStrict(Uint8Array.of(55))).rejects.toThrow('write failed');
    expect(state.unlinks).toHaveLength(2);
    expect(state.files.size).toBe(0);
  });
});

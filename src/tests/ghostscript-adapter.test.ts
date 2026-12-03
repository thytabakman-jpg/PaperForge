import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  getUrl: vi.fn(),
  loadGsModule: vi.fn(),
  convertToPdfA: vi.fn(),
  convertFontsToOutlines: vi.fn(),
}));
vi.mock('../js/utils/wasm-provider.js', () => ({
  WasmProvider: { getUrl: mocks.getUrl, isConfigured: () => true },
}));
vi.mock('../js/utils/ghostscript-loader.js', () => ({
  loadGsModule: mocks.loadGsModule,
  convertToPdfA: mocks.convertToPdfA,
  convertFontsToOutlines: mocks.convertFontsToOutlines,
}));
import { clearGhostscriptCache, loadGhostscript } from '../js/utils/ghostscript-dynamic-loader.js';

beforeEach(() => {
  vi.resetAllMocks();
  clearGhostscriptCache();
  mocks.getUrl.mockReturnValue('https://example.test/gs/');
  mocks.loadGsModule.mockResolvedValue({});
});

describe('Ghostscript compatibility adapter', () => {
  it('shares the raw engine and delegates conversion to the canonical operations', async () => {
    mocks.convertToPdfA.mockResolvedValue(Uint8Array.of(8));
    mocks.convertFontsToOutlines.mockResolvedValue(Uint8Array.of(9));
    const [a, b] = await Promise.all([loadGhostscript(), loadGhostscript()]);
    expect(a).toBe(b);
    expect(mocks.loadGsModule).toHaveBeenCalledTimes(1);
    const input = Uint8Array.of(1);
    expect(new Uint8Array(await a.convertToPDFA(input.buffer, 'PDF/A-2b'))).toEqual(Uint8Array.of(8));
    expect(mocks.convertToPdfA).toHaveBeenCalledWith(input, 'PDF/A-2b');
    expect(new Uint8Array(await a.fontToOutline(input.buffer))).toEqual(Uint8Array.of(9));
  });

  it('allows initialization after the provider is configured', async () => {
    mocks.getUrl.mockReturnValueOnce(undefined);
    await expect(loadGhostscript()).rejects.toThrow();
    await expect(loadGhostscript()).resolves.toBeDefined();
    expect(mocks.loadGsModule).toHaveBeenCalledTimes(1);
  });
});

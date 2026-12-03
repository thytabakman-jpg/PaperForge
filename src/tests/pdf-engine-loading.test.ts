import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  createModule: vi.fn(),
  showLoader: vi.fn(),
  hideLoader: vi.fn(),
  showAlert: vi.fn(),
}));
vi.mock('@neslinesli93/qpdf-wasm', () => ({ default: mocks.createModule }));
vi.mock('../js/ui.js', () => ({
  showLoader: mocks.showLoader,
  hideLoader: mocks.hideLoader,
  showAlert: mocks.showAlert,
}));

beforeEach(() => {
  vi.resetModules();
  vi.resetAllMocks();
});

describe('qpdf loader ownership', () => {
  it('initializes a single module for concurrent requests', async () => {
    const module = { FS: {} };
    mocks.createModule.mockResolvedValue(module);
    const { initializeQpdf } = await import('../js/utils/pdf-engine-loading.js');
    const [a, b] = await Promise.all([initializeQpdf(), initializeQpdf()]);
    expect(a).toBe(module);
    expect(b).toBe(module);
    expect(await initializeQpdf()).toBe(module);
    expect(mocks.createModule).toHaveBeenCalledTimes(1);
    expect(mocks.showLoader).toHaveBeenCalledTimes(1);
    expect(mocks.hideLoader).toHaveBeenCalledTimes(1);
  });

  it('retries after initialization fails and reports the error once', async () => {
    mocks.createModule.mockRejectedValueOnce(new Error('offline'));
    mocks.createModule.mockResolvedValueOnce({ FS: {} });
    const { initializeQpdf } = await import('../js/utils/pdf-engine-loading.js');
    const results = await Promise.allSettled([initializeQpdf(), initializeQpdf()]);
    expect(results.map((result) => result.status)).toEqual(['rejected', 'rejected']);
    expect(mocks.showAlert).toHaveBeenCalledTimes(1);
    await expect(initializeQpdf()).resolves.toEqual({ FS: {} });
    expect(mocks.createModule).toHaveBeenCalledTimes(2);
  });
});

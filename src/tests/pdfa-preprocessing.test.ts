import { beforeEach, describe, expect, it, vi } from 'vitest';

const { rasterizePdf, loadPyMuPDF } = vi.hoisted(() => ({
  rasterizePdf: vi.fn(),
  loadPyMuPDF: vi.fn(),
}));
vi.mock('../js/utils/pymupdf-loader.js', () => ({ loadPyMuPDF }));
import { preparePdfAInput } from '../js/utils/pdfa-preprocessing.js';

beforeEach(() => {
  vi.resetAllMocks();
  loadPyMuPDF.mockResolvedValue({ rasterizePdf });
});

describe('PDF/A preprocessing', () => {
  it('preserves input without loading an engine when pre-flattening is disabled', async () => {
    const input = new Blob(['original']);
    expect(await preparePdfAInput(input, false)).toBe(input);
    expect(loadPyMuPDF).not.toHaveBeenCalled();
  });

  it('applies identical 300 DPI PNG rasterization to each selected file', async () => {
    const inputs = [new Blob(['first']), new Blob(['second'])];
    const outputs = [new Blob(['flat1']), new Blob(['flat2'])];
    rasterizePdf.mockResolvedValueOnce(outputs[0]).mockResolvedValueOnce(outputs[1]);
    expect(await Promise.all(inputs.map((file) => preparePdfAInput(file, true)))).toEqual(outputs);
    for (const input of inputs) expect(rasterizePdf).toHaveBeenCalledWith(input, { dpi: 300, format: 'png' });
  });
});

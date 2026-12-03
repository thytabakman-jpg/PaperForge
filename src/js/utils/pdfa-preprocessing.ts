import { loadPyMuPDF } from './pymupdf-loader.js';

export async function preparePdfAInput(input: Blob, preFlatten: boolean): Promise<Blob> {
  if (!preFlatten) return input;
  const pymupdf = await loadPyMuPDF();
  return pymupdf.rasterizePdf(input, { dpi: 300, format: 'png' });
}

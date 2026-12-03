import { PDFDocument } from 'pdf-lib';
import { initializeQpdf } from './helpers.js';

import { trText } from '../i18n/i18n.js';

type LoadOptions = Parameters<typeof PDFDocument.load>[1];
type PDFDocumentInstance = Awaited<ReturnType<typeof PDFDocument.load>>;

let qpdfOperationId = 0;

async function runQpdf(
  pdf: Uint8Array,
  args: string[],
  strict = false
): Promise<Uint8Array | null> {
  // The engine is shared; never read an earlier operation's output file.
  const prefix = `/paperforge-repair-${++qpdfOperationId}`;
  const input = `${prefix}-input.pdf`;
  const output = `${prefix}-output.pdf`;
  try {
    const qpdf = await initializeQpdf();
    try {
      qpdf.FS.writeFile(input, pdf);
      try {
        qpdf.callMain([input, ...args, output]);
      } catch (e) {
        if (strict) throw e;
        console.warn('[loadPdfDocument] qpdf repair warning:', e);
      }
      try {
        return qpdf.FS.readFile(output, { encoding: 'binary' });
      } catch (e) {
        if (strict) throw e;
        console.warn('[loadPdfDocument] Failed to read repaired output:', e);
        return null;
      }
    } finally {
      for (const file of [input, output]) {
        try {
          qpdf.FS.unlink(file);
        } catch (e) {
          console.warn('[loadPdfDocument] Cleanup error:', e);
        }
      }
    }
  } catch (e) {
    if (strict) throw e;
    console.warn('[loadPdfDocument] qpdf not available for repair:', e);
    return null;
  }
}

export function repairPdfBytes(pdf: Uint8Array): Promise<Uint8Array | null> {
  return runQpdf(pdf, ['--decrypt']);
}

/** Workflow repair retains strict error propagation; all callers share isolation. */
export async function repairPdfBytesStrict(pdf: Uint8Array): Promise<Uint8Array> {
  const repaired = await runQpdf(pdf, ['--decrypt'], true);
  if (repaired === null) throw new Error(trText('PDF repair failed.'));
  return repaired;
}

export async function removeUnreferencedObjects(
  pdf: Uint8Array | ArrayBuffer
): Promise<Uint8Array> {
  const cleaned = await runQpdf(
    pdf instanceof Uint8Array ? pdf : new Uint8Array(pdf),
    []
  );
  if (!cleaned) {
    throw new Error(trText('Could not remove leftover data from the PDF.'));
  }
  return cleaned;
}

export async function loadPdfDocument(
  pdf: Uint8Array | ArrayBuffer,
  options?: LoadOptions
): Promise<PDFDocumentInstance> {
  const loadOpts = {
    ignoreEncryption: true,
    throwOnInvalidObject: false,
    ...options,
  };

  const inputBytes = pdf instanceof Uint8Array ? pdf : new Uint8Array(pdf);
  const repaired = await repairPdfBytes(inputBytes);

  if (repaired) {
    try {
      return await PDFDocument.load(repaired, loadOpts);
    } catch (e) {
      console.warn(
        '[loadPdfDocument] Failed to load repaired PDF, falling back to original:',
        e
      );
    }
  }

  return PDFDocument.load(pdf, loadOpts);
}

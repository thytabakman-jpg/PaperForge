import createModule from '@neslinesli93/qpdf-wasm';
import type { QpdfInstanceExtended } from '@/types';
import { showLoader, hideLoader, showAlert } from '../ui.js';
import * as pdfjsLib from 'pdfjs-dist';
import type { DocumentInitParameters } from 'pdfjs-dist/types/src/display/api';

let qpdfInstance: QpdfInstanceExtended | null = null;
let qpdfLoadPromise: Promise<QpdfInstanceExtended> | null = null;

/**
 * Initialize qpdf-wasm singleton.
 * Subsequent calls return the same instance.
 */
export async function initializeQpdf(): Promise<QpdfInstanceExtended> {
  if (qpdfInstance) return qpdfInstance;
  if (qpdfLoadPromise) return qpdfLoadPromise;

  const pending = initializeQpdfModule();
  qpdfLoadPromise = pending;
  try {
    return await pending;
  } finally {
    if (qpdfLoadPromise === pending) qpdfLoadPromise = null;
  }
}

async function initializeQpdfModule(): Promise<QpdfInstanceExtended> {
  showLoader('Initializing PDF engine...');
  try {
    qpdfInstance = (await createModule({
      locateFile: () => import.meta.env.BASE_URL + 'qpdf.wasm',
    })) as unknown as QpdfInstanceExtended;
  } catch (error) {
    console.error('Failed to initialize qpdf-wasm:', error);
    showAlert(
      'Initialization Error',
      'Could not load the PDF engine. Please refresh the page and try again.'
    );
    throw error;
  } finally {
    hideLoader();
  }

  return qpdfInstance;
}

/**
 * Wrapper for pdfjsLib.getDocument that adds the required wasmUrl configuration.
 * Use this instead of calling pdfjsLib.getDocument directly.
 * @param src The source to load (url string, typed array, or parameters object)
 * @returns The PDF loading task
 */
export function getPDFDocument(
  src: string | Uint8Array | ArrayBuffer | DocumentInitParameters
) {
  let params: DocumentInitParameters;

  if (typeof src === 'string') {
    params = { url: src };
  } else if (src instanceof Uint8Array || src instanceof ArrayBuffer) {
    params = { data: src };
  } else {
    params = src;
  }

  return pdfjsLib.getDocument({
    ...params,
    wasmUrl: import.meta.env.BASE_URL + 'pdfjs-viewer/wasm/',
  });
}

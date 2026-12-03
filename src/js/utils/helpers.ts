// Compatibility surface for existing tool imports. Implementation ownership is
// assigned to the domain modules below; keep re-exports until consumers migrate.
import { createIcons } from 'lucide';
import { state, resetState } from '../state.js';

export {
  getStandardPageName,
  convertPoints,
  hexToRgb,
  formatBytes,
  formatIsoDate,
  formatStars,
  truncateFilename,
  formatShortcutDisplay,
  formatRawDate,
} from './display-formatting.js';
export {
  downloadFile,
  readFileAsArrayBuffer,
  uint8ArrayToBase64,
  getCleanPdfFilename,
} from './file-io.js';
export { escapeHtml, sanitizeEmailHtml } from './html-safety.js';
export { initializeQpdf, getPDFDocument } from './pdf-engine-loading.js';
export { parsePageRanges } from './page-ranges.js';

export function initializeIcons(): void {
  createIcons({
    attrs: {
      class: 'bento-icon',
      'stroke-width': '1.5',
    },
  });
}

export function resetAndReloadTool(preResetCallback?: () => void) {
  const toolid = state.activeTool;

  if (preResetCallback) {
    preResetCallback();
  }

  resetState();

  if (toolid) {
    const element = document.querySelector(
      `[data-tool-id="${toolid}"]`
    ) as HTMLElement;
    if (element) element.click();
  }
}

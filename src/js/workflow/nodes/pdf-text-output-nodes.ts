import { ClassicPreset } from 'rete';
import { BaseWorkflowNode } from './base-node';
import { pdfSocket } from '../sockets';
import type { SocketData } from '../types';
import { requirePdfInput, extractAllPdfs } from '../types';
import { downloadFile } from '../../utils/helpers.js';
import { loadPyMuPDF } from '../../utils/pymupdf-loader.js';

type TextOutputFormat = 'text' | 'markdown';

const outputFormats = {
  text: { label: 'PDF to Text', extension: '.txt', mime: 'text/plain', archive: 'text_files.zip' },
  markdown: { label: 'PDF to Markdown', extension: '.md', mime: 'text/markdown', archive: 'markdown_files.zip' },
} as const;

abstract class PdfTextOutputNode extends BaseWorkflowNode {
  readonly category = 'Output' as const;

  constructor(private readonly format: TextOutputFormat) {
    super(outputFormats[format].label);
    this.addInput('pdf', new ClassicPreset.Input(pdfSocket, 'PDF'));
  }

  private async extract(bytes: Uint8Array): Promise<string> {
    const pymupdf = await loadPyMuPDF();
    const blob = new Blob([new Uint8Array(bytes)], { type: 'application/pdf' });
    return this.format === 'text'
      ? pymupdf.pdfToText(blob)
      : pymupdf.pdfToMarkdown(blob, { includeImages: false });
  }

  async data(inputs: Record<string, SocketData[]>): Promise<Record<string, SocketData>> {
    const { label, extension, mime, archive } = outputFormats[this.format];
    const allPdfs = extractAllPdfs(requirePdfInput(inputs, label));
    const filename = (name: string) => name.replace(/\.pdf$/i, '') + extension;

    if (allPdfs.length === 1) {
      const content = await this.extract(allPdfs[0].bytes);
      downloadFile(new Blob([content], { type: mime }), filename(allPdfs[0].filename));
    } else {
      const JSZip = (await import('jszip')).default;
      const zip = new JSZip();
      for (const pdf of allPdfs) {
        zip.file(filename(pdf.filename), await this.extract(pdf.bytes));
      }
      downloadFile(await zip.generateAsync({ type: 'blob' }), archive);
    }
    return {};
  }
}

export class PdfToTextNode extends PdfTextOutputNode {
  readonly icon = 'ph-text-aa';
  readonly description = 'Extract text from PDF';
  constructor() { super('text'); }
}

export class PdfToMarkdownNode extends PdfTextOutputNode {
  readonly icon = 'ph-markdown-logo';
  readonly description = 'Extract text from PDF as Markdown';
  constructor() { super('markdown'); }
}

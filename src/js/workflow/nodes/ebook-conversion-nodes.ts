import { ClassicPreset } from 'rete';
import { BaseWorkflowNode } from './base-node';
import { pdfSocket } from '../sockets';
import type { PDFData, SocketData, MultiPDFData } from '../types';
import { loadPyMuPDF } from '../../utils/pymupdf-loader.js';
import { loadPdfDocument } from '../../utils/load-pdf-document.js';
import { wfError } from '../errors';

/** Shared e-book and comic archive conversion; keep each input type's contract. */
abstract class EbookConversionNode extends BaseWorkflowNode {
  readonly category = 'Input' as const;
  private files: File[] = [];

  constructor(
    label: string,
    private readonly extensions: readonly string[],
    private readonly pluralLabel: string,
    private readonly emptyError: string,
    private readonly filetype: 'epub' | 'mobi' | 'fb2' | 'cbz',
    private readonly outputExtension: RegExp,
    private readonly caseSensitive = false
  ) {
    super(label);
    this.addOutput('pdf', new ClassicPreset.Output(pdfSocket, 'PDF'));
  }

  async addFiles(fileList: File[]): Promise<void> {
    for (const file of fileList) {
      const name = this.caseSensitive ? file.name : file.name.toLowerCase();
      if (this.extensions.some((ext) => name.endsWith(ext))) {
        this.files.push(file);
      }
    }
  }

  removeFile(index: number): void {
    this.files.splice(index, 1);
  }
  hasFile(): boolean {
    return this.files.length > 0;
  }
  getFileCount(): number {
    return this.files.length;
  }
  getFilenames(): string[] {
    return this.files.map((f) => f.name);
  }
  getFilename(): string {
    if (this.files.length === 0) return '';
    if (this.files.length === 1) return this.files[0].name;
    return `${this.files.length} ${this.pluralLabel}`;
  }

  async data(
    _inputs: Record<string, SocketData[]>
  ): Promise<Record<string, SocketData>> {
    if (this.files.length === 0) throw new Error(wfError(this.emptyError));

    const pymupdf = await loadPyMuPDF();
    const results: PDFData[] = [];
    for (const file of this.files) {
      const blob = await pymupdf.convertToPdf(file, { filetype: this.filetype });
      const bytes = new Uint8Array(await blob.arrayBuffer());
      const document = await loadPdfDocument(bytes);
      results.push({
        type: 'pdf',
        document,
        bytes,
        filename: file.name.replace(this.outputExtension, '.pdf'),
      });
    }

    if (results.length === 1) return { pdf: results[0] };
    return { pdf: { type: 'multi-pdf', items: results } as MultiPDFData };
  }
}

export class EpubToPdfNode extends EbookConversionNode {
  readonly icon = 'ph-book-open-text';
  readonly description = 'Upload EPUB and convert to PDF';

  constructor() {
    super(
      'EPUB Input',
      ['.epub'],
      'EPUB files',
      'noEpubUploaded',
      'epub',
      /\.epub$/i,
      true
    );
  }
}

export class MobiToPdfNode extends EbookConversionNode {
  readonly icon = 'ph-book-open-text';
  readonly description = 'Upload MOBI e-books and convert to PDF';

  constructor() {
    super(
      'MOBI Input',
      ['.mobi'],
      'MOBI files',
      'noMobiUploaded',
      'mobi',
      /\.mobi$/i
    );
  }
}

export class Fb2ToPdfNode extends EbookConversionNode {
  readonly icon = 'ph-book-bookmark';
  readonly description = 'Upload FB2 e-books and convert to PDF';

  constructor() {
    super(
      'FB2 Input',
      ['.fb2'],
      'FB2 files',
      'noFb2Uploaded',
      'fb2',
      /\.fb2$/i
    );
  }
}

export class CbzToPdfNode extends EbookConversionNode {
  readonly icon = 'ph-book-open';
  readonly description = 'Upload comic book archives and convert to PDF';

  constructor() {
    super(
      'CBZ Input',
      ['.cbz', '.cbr'],
      'comic archives',
      'noCbzUploaded',
      'cbz',
      /\.(cbz|cbr)$/i
    );
  }
}

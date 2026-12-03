import { ClassicPreset } from 'rete';
import { BaseWorkflowNode } from './base-node';
import { pdfSocket } from '../sockets';
import type { PDFData, SocketData, MultiPDFData } from '../types';
import { getLibreOfficeConverter } from '../../utils/libreoffice-loader.js';
import { loadPdfDocument } from '../../utils/load-pdf-document.js';
import { wfError } from '../errors';

/** Owns the common file-input lifecycle and LibreOffice conversion. */
abstract class OfficeConversionNode extends BaseWorkflowNode {
  readonly category = 'Input' as const;
  private files: File[] = [];

  constructor(
    label: string,
    private readonly extensions: readonly string[],
    private readonly pluralLabel: string,
    private readonly emptyError: string,
    private readonly outputExtension: RegExp
  ) {
    super(label);
    this.addOutput('pdf', new ClassicPreset.Output(pdfSocket, 'PDF'));
  }

  async addFiles(fileList: File[]): Promise<void> {
    for (const file of fileList) {
      const name = file.name.toLowerCase();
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

    const converter = getLibreOfficeConverter();
    await converter.initialize();

    const results: PDFData[] = [];
    for (const file of this.files) {
      const resultBlob = await converter.convertToPdf(file);
      const bytes = new Uint8Array(await resultBlob.arrayBuffer());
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

export class WordToPdfNode extends OfficeConversionNode {
  readonly icon = 'ph-microsoft-word-logo';
  readonly description = 'Upload Word document and convert to PDF';

  constructor() {
    super(
      'Word Input',
      ['.doc', '.docx', '.odt', '.rtf'],
      'documents',
      'noWordDocsUploaded',
      /\.[^.]+$/
    );
  }
}

export class ExcelToPdfNode extends OfficeConversionNode {
  readonly icon = 'ph-microsoft-excel-logo';
  readonly description = 'Upload Excel spreadsheet and convert to PDF';

  constructor() {
    super(
      'Excel Input',
      ['.xlsx', '.xls', '.ods', '.csv'],
      'spreadsheets',
      'noExcelUploaded',
      /\.[^.]+$/
    );
  }
}

export class PowerPointToPdfNode extends OfficeConversionNode {
  readonly icon = 'ph-microsoft-powerpoint-logo';
  readonly description = 'Upload PowerPoint and convert to PDF';

  constructor() {
    super(
      'PowerPoint Input',
      ['.ppt', '.pptx', '.odp'],
      'presentations',
      'noPowerPointUploaded',
      /\.[^.]+$/
    );
  }
}

export class OdgToPdfNode extends OfficeConversionNode {
  readonly icon = 'ph-image';
  readonly description = 'Upload OpenDocument Graphics and convert to PDF';

  constructor() {
    super(
      'ODG Input',
      ['.odg'],
      'ODG files',
      'noOdgUploaded',
      /\.odg$/i
    );
  }
}

export class WpdToPdfNode extends OfficeConversionNode {
  readonly icon = 'ph-file-text';
  readonly description = 'Upload WordPerfect documents and convert to PDF';

  constructor() {
    super(
      'WPD Input',
      ['.wpd'],
      'WPD files',
      'noWpdUploaded',
      /\.wpd$/i
    );
  }
}

export class WpsToPdfNode extends OfficeConversionNode {
  readonly icon = 'ph-file-text';
  readonly description = 'Upload WPS Office documents and convert to PDF';

  constructor() {
    super(
      'WPS Input',
      ['.wps'],
      'WPS files',
      'noWpsUploaded',
      /\.wps$/i
    );
  }
}

export class PagesToPdfNode extends OfficeConversionNode {
  readonly icon = 'ph-file-text';
  readonly description = 'Upload Apple Pages documents and convert to PDF';

  constructor() {
    super(
      'Pages Input',
      ['.pages'],
      'Pages files',
      'noPagesUploaded',
      /\.pages$/i
    );
  }
}

export class PubToPdfNode extends OfficeConversionNode {
  readonly icon = 'ph-book-open';
  readonly description = 'Upload Microsoft Publisher files and convert to PDF';

  constructor() {
    super(
      'PUB Input',
      ['.pub'],
      'PUB files',
      'noPubUploaded',
      /\.pub$/i
    );
  }
}

export class VsdToPdfNode extends OfficeConversionNode {
  readonly icon = 'ph-git-branch';
  readonly description = 'Upload Visio diagrams and convert to PDF';

  constructor() {
    super(
      'VSD Input',
      ['.vsd', '.vsdx'],
      'Visio files',
      'noVsdUploaded',
      /\.(vsd|vsdx)$/i
    );
  }
}

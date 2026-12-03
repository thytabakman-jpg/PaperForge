import { ClassicPreset } from 'rete';
import { BaseWorkflowNode } from './base-node';
import { pdfSocket } from '../sockets';
import type { SocketData, MultiPDFData } from '../types';
import { requirePdfInput, processBatch, extractAllPdfs } from '../types';
import {
  reversePdfDocument,
  rotatePdfUniform,
  deletePdfPages,
  parseDeletePages,
  parsePageRange,
  splitPdf,
} from '../../utils/pdf-operations';
import { loadPdfDocument } from '../../utils/load-pdf-document.js';
import { mergePdfsCpdf } from '../../utils/merge-cpdf';
import { wfError } from '../errors';
import { PDFDocument } from 'pdf-lib';

export class ReversePagesNode extends BaseWorkflowNode {
  readonly category = 'Organize & Manage' as const;
  readonly icon = 'ph-sort-descending';
  readonly description = 'Reverse page order';

  constructor() {
    super('Reverse Pages');
    this.addInput('pdf', new ClassicPreset.Input(pdfSocket, 'PDF'));
    this.addOutput('pdf', new ClassicPreset.Output(pdfSocket, 'Reversed PDF'));
  }

  async data(
    inputs: Record<string, SocketData[]>
  ): Promise<Record<string, SocketData>> {
    const pdfInputs = requirePdfInput(inputs, 'Reverse Pages');

    return {
      pdf: await processBatch(pdfInputs, async (input) => {
        const srcDoc = await loadPdfDocument(input.bytes);
        const newDoc = await reversePdfDocument(srcDoc);
        const pdfBytes = await newDoc.save();
        return {
          type: 'pdf',
          document: newDoc,
          bytes: new Uint8Array(pdfBytes),
          filename: input.filename.replace(/\.pdf$/i, '_reversed.pdf'),
        };
      }),
    };
  }
}

export class RotateNode extends BaseWorkflowNode {
  readonly category = 'Organize & Manage' as const;
  readonly icon = 'ph-arrow-clockwise';
  readonly description = 'Rotate all pages';

  constructor() {
    super('Rotate');
    this.addInput('pdf', new ClassicPreset.Input(pdfSocket, 'PDF'));
    this.addOutput('pdf', new ClassicPreset.Output(pdfSocket, 'Rotated PDF'));
    this.addControl(
      'angle',
      new ClassicPreset.InputControl('text', { initial: '90' })
    );
  }

  async data(
    inputs: Record<string, SocketData[]>
  ): Promise<Record<string, SocketData>> {
    const pdfInputs = requirePdfInput(inputs, 'Rotate');
    const angleControl = this.controls['angle'] as
      | ClassicPreset.InputControl<'text'>
      | undefined;
    const angle = parseInt(angleControl?.value ?? '90', 10) || 90;

    return {
      pdf: await processBatch(pdfInputs, async (input) => {
        const resultBytes = await rotatePdfUniform(input.bytes, angle);
        const resultDoc = await loadPdfDocument(resultBytes);
        return {
          type: 'pdf',
          document: resultDoc,
          bytes: resultBytes,
          filename: input.filename.replace(/\.pdf$/i, '_rotated.pdf'),
        };
      }),
    };
  }
}

export class DeletePagesNode extends BaseWorkflowNode {
  readonly category = 'Organize & Manage' as const;
  readonly icon = 'ph-trash';
  readonly description = 'Remove specific pages';

  constructor() {
    super('Delete Pages');
    this.addInput('pdf', new ClassicPreset.Input(pdfSocket, 'PDF'));
    this.addOutput('pdf', new ClassicPreset.Output(pdfSocket, 'PDF'));
    this.addControl(
      'pages',
      new ClassicPreset.InputControl('text', { initial: '1' })
    );
  }

  async data(
    inputs: Record<string, SocketData[]>
  ): Promise<Record<string, SocketData>> {
    const pdfInputs = requirePdfInput(inputs, 'Delete Pages');
    const pagesControl = this.controls['pages'] as
      | ClassicPreset.InputControl<'text'>
      | undefined;
    const deleteStr = pagesControl?.value || '';

    return {
      pdf: await processBatch(pdfInputs, async (input) => {
        const srcDoc = await loadPdfDocument(input.bytes);
        const totalPages = srcDoc.getPageCount();
        const pagesToDelete = parseDeletePages(deleteStr, totalPages);
        const resultBytes = await deletePdfPages(input.bytes, pagesToDelete);
        const resultDoc = await loadPdfDocument(resultBytes);
        return {
          type: 'pdf',
          document: resultDoc,
          bytes: resultBytes,
          filename: input.filename.replace(/\.pdf$/i, '_trimmed.pdf'),
        };
      }),
    };
  }
}

export class MergeNode extends BaseWorkflowNode {
  readonly category = 'Organize & Manage' as const;
  readonly icon = 'ph-browsers';
  readonly description = 'Combine multiple PDFs into one';

  constructor() {
    super('Merge PDFs');
    this.addInput('pdf', new ClassicPreset.Input(pdfSocket, 'PDFs', true));
    this.addOutput('pdf', new ClassicPreset.Output(pdfSocket, 'Merged PDF'));
    this.addControl(
      'retainPageLabels',
      new ClassicPreset.InputControl('text', { initial: 'false' })
    );
  }

  async data(
    inputs: Record<string, SocketData[]>
  ): Promise<Record<string, SocketData>> {
    const allInputs = Object.values(inputs).flat();
    const allPdfs = extractAllPdfs(allInputs);
    if (allPdfs.length === 0)
      throw new Error(wfError('noPdfsConnected', { node: 'Merge' }));

    const filesToMerge = allPdfs.map((p, idx) => ({
      name: p.filename || `input-${idx}.pdf`,
      data: p.bytes.slice().buffer as ArrayBuffer,
    }));

    const retainCtrl = this.controls['retainPageLabels'] as
      | ClassicPreset.InputControl<'text'>
      | undefined;
    const retainPageLabels = (retainCtrl?.value ?? 'false') === 'true';

    const mergedBytes = await mergePdfsCpdf(filesToMerge, { retainPageLabels });
    const mergedDoc = await loadPdfDocument(mergedBytes);

    return {
      pdf: {
        type: 'pdf',
        document: mergedDoc,
        bytes: mergedBytes,
        filename: 'merged.pdf',
      },
    };
  }
}

export class ExtractPagesNode extends BaseWorkflowNode {
  readonly category = 'Organize & Manage' as const;
  readonly icon = 'ph-squares-four';
  readonly description = 'Extract pages as separate PDFs';

  constructor() {
    super('Extract Pages');
    this.addInput('pdf', new ClassicPreset.Input(pdfSocket, 'PDF'));
    this.addOutput(
      'pdf',
      new ClassicPreset.Output(pdfSocket, 'Extracted PDFs')
    );
    this.addControl(
      'pages',
      new ClassicPreset.InputControl('text', { initial: '1,2,3' })
    );
  }

  async data(
    inputs: Record<string, SocketData[]>
  ): Promise<Record<string, SocketData>> {
    const pdfInputs = requirePdfInput(inputs, 'Extract Pages');
    const allPdfs = extractAllPdfs(pdfInputs);

    const pagesCtrl = this.controls['pages'] as
      | ClassicPreset.InputControl<'text'>
      | undefined;
    const rangeStr = pagesCtrl?.value || '1';

    const allItems = [];
    for (const input of allPdfs) {
      const srcDoc = await loadPdfDocument(input.bytes);
      const totalPages = srcDoc.getPageCount();
      const indices = parsePageRange(rangeStr, totalPages);

      for (const idx of indices) {
        const newPdf = await PDFDocument.create();
        const [copiedPage] = await newPdf.copyPages(srcDoc, [idx]);
        newPdf.addPage(copiedPage);
        const pdfBytes = await newPdf.save();
        allItems.push({
          type: 'pdf' as const,
          document: newPdf,
          bytes: new Uint8Array(pdfBytes),
          filename: `page_${idx + 1}.pdf`,
        });
      }
    }

    if (allItems.length === 1) {
      return { pdf: allItems[0] };
    }

    const result: MultiPDFData = {
      type: 'multi-pdf',
      items: allItems,
    };
    return { pdf: result };
  }
}

export class AddBlankPageNode extends BaseWorkflowNode {
  readonly category = 'Organize & Manage' as const;
  readonly icon = 'ph-file-plus';
  readonly description = 'Insert blank pages';

  constructor() {
    super('Add Blank Page');
    this.addInput('pdf', new ClassicPreset.Input(pdfSocket, 'PDF'));
    this.addOutput('pdf', new ClassicPreset.Output(pdfSocket, 'PDF'));
    this.addControl(
      'blankPosition',
      new ClassicPreset.InputControl('text', { initial: 'end' })
    );
    this.addControl(
      'afterPage',
      new ClassicPreset.InputControl('number', { initial: 1 })
    );
    this.addControl(
      'count',
      new ClassicPreset.InputControl('number', { initial: 1 })
    );
  }

  async data(
    inputs: Record<string, SocketData[]>
  ): Promise<Record<string, SocketData>> {
    const pdfInputs = requirePdfInput(inputs, 'Add Blank Page');
    const posCtrl = this.controls['blankPosition'] as
      | ClassicPreset.InputControl<'text'>
      | undefined;
    const position = posCtrl?.value || 'end';
    const afterPageCtrl = this.controls['afterPage'] as
      | ClassicPreset.InputControl<'number'>
      | undefined;
    const afterPage = afterPageCtrl?.value ?? 1;
    const countCtrl = this.controls['count'] as
      | ClassicPreset.InputControl<'number'>
      | undefined;
    const count = Math.max(1, Math.min(100, countCtrl?.value ?? 1));

    return {
      pdf: await processBatch(pdfInputs, async (input) => {
        const pdfDoc = await loadPdfDocument(input.bytes);
        const firstPage = pdfDoc.getPages()[0];
        const { width, height } = firstPage
          ? firstPage.getSize()
          : { width: 595.28, height: 841.89 };
        for (let i = 0; i < count; i++) {
          if (position === 'start') {
            pdfDoc.insertPage(0, [width, height]);
          } else if (position === 'after') {
            const insertAt =
              Math.min(Math.max(1, afterPage), pdfDoc.getPageCount()) + i;
            pdfDoc.insertPage(insertAt, [width, height]);
          } else {
            pdfDoc.addPage([width, height]);
          }
        }
        const pdfBytes = await pdfDoc.save();
        return {
          type: 'pdf',
          document: pdfDoc,
          bytes: new Uint8Array(pdfBytes),
          filename: input.filename.replace(/\.pdf$/i, '_blank.pdf'),
        };
      }),
    };
  }
}

export class SplitNode extends BaseWorkflowNode {
  readonly category = 'Organize & Manage' as const;
  readonly icon = 'ph-scissors';
  readonly description = 'Extract a range of pages';

  constructor() {
    super('Split PDF');
    this.addInput('pdf', new ClassicPreset.Input(pdfSocket, 'PDF'));
    this.addOutput('pdf', new ClassicPreset.Output(pdfSocket, 'Split PDF'));
    this.addControl(
      'pages',
      new ClassicPreset.InputControl('text', { initial: '1-3' })
    );
  }

  async data(
    inputs: Record<string, SocketData[]>
  ): Promise<Record<string, SocketData>> {
    const pdfInputs = requirePdfInput(inputs, 'Split PDF');
    const pagesControl = this.controls['pages'] as
      | ClassicPreset.InputControl<'text'>
      | undefined;
    const rangeStr = pagesControl?.value || '1';

    return {
      pdf: await processBatch(pdfInputs, async (input) => {
        const srcDoc = await loadPdfDocument(input.bytes);
        const totalPages = srcDoc.getPageCount();
        const indices = parsePageRange(rangeStr, totalPages);
        const resultBytes = await splitPdf(input.bytes, indices);
        const resultDoc = await loadPdfDocument(resultBytes);
        return {
          type: 'pdf',
          document: resultDoc,
          bytes: resultBytes,
          filename: input.filename.replace(/\.pdf$/i, '_split.pdf'),
        };
      }),
    };
  }
}

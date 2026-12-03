import { ClassicPreset } from 'rete';
import { BaseWorkflowNode } from './base-node';
import { pdfSocket } from '../sockets';
import type { SocketData } from '../types';
import { requirePdfInput, processBatch } from '../types';
import { loadPdfDocument, repairPdfBytesStrict } from '../../utils/load-pdf-document.js';

export class RepairNode extends BaseWorkflowNode {
  readonly category = 'Optimize & Repair' as const;
  readonly icon = 'ph-wrench';
  readonly description = 'Repair corrupted PDF';

  constructor() {
    super('Repair');
    this.addInput('pdf', new ClassicPreset.Input(pdfSocket, 'PDF'));
    this.addOutput('pdf', new ClassicPreset.Output(pdfSocket, 'Repaired PDF'));
  }

  async data(
    inputs: Record<string, SocketData[]>
  ): Promise<Record<string, SocketData>> {
    const pdfInputs = requirePdfInput(inputs, 'Repair');

    return {
      pdf: await processBatch(pdfInputs, async (input) => {
        const repairedData = await repairPdfBytesStrict(input.bytes);
        const resultBytes = new Uint8Array(repairedData);
        const resultDoc = await loadPdfDocument(resultBytes);

        return {
          type: 'pdf',
          document: resultDoc,
          bytes: resultBytes,
          filename: input.filename.replace(/\.pdf$/i, '_repaired.pdf'),
        };
      }),
    };
  }
}

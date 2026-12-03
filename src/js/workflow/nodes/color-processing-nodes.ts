import { ClassicPreset } from 'rete';
import { BaseWorkflowNode } from './base-node';
import { pdfSocket } from '../sockets';
import type { SocketData } from '../types';
import { requirePdfInput, processBatch } from '../types';
import { applyGreyscale, applyInvertColors, applyColorAdjustments } from '../../utils/image-effects';
import { PDFDocument } from 'pdf-lib';
import * as pdfjsLib from 'pdfjs-dist';
import type { AdjustColorsSettings } from '../../types/adjust-colors-type';
import { wfError } from '../errors';

async function renderColorPage(
  page: pdfjsLib.PDFPageProxy,
  scale: number,
  pageNumber: number
) {
  const viewport = page.getViewport({ scale });
  const canvas = document.createElement('canvas');
  canvas.width = viewport.width;
  canvas.height = viewport.height;
  const ctx = canvas.getContext('2d');
  if (!ctx)
    throw new Error(wfError('failedToGetCanvasContext', { page: pageNumber }));
  await page.render({ canvasContext: ctx, viewport, canvas }).promise;
  return { viewport, canvas, ctx };
}

export class GreyscaleNode extends BaseWorkflowNode {
  readonly category = 'Edit & Annotate' as const;
  readonly icon = 'ph-palette';
  readonly description = 'Convert to greyscale';

  constructor() {
    super('Greyscale');
    this.addInput('pdf', new ClassicPreset.Input(pdfSocket, 'PDF'));
    this.addOutput('pdf', new ClassicPreset.Output(pdfSocket, 'Greyscale PDF'));
  }

  async data(
    inputs: Record<string, SocketData[]>
  ): Promise<Record<string, SocketData>> {
    const pdfInputs = requirePdfInput(inputs, 'Greyscale');

    return {
      pdf: await processBatch(pdfInputs, async (input) => {
        const newPdfDoc = await PDFDocument.create();
        const pdfjsDoc = await pdfjsLib.getDocument({ data: input.bytes })
          .promise;

        for (let i = 1; i <= pdfjsDoc.numPages; i++) {
          const page = await pdfjsDoc.getPage(i);
          const { viewport, canvas, ctx } = await renderColorPage(page, 2.0, i);

          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          applyGreyscale(imageData);
          ctx.putImageData(imageData, 0, 0);

          const jpegBlob = await new Promise<Blob | null>((resolve) =>
            canvas.toBlob(resolve, 'image/jpeg', 0.9)
          );

          if (!jpegBlob)
            throw new Error(wfError('failedToRenderPageToImage', { page: i }));
          const jpegBytes = await jpegBlob.arrayBuffer();
          const jpegImage = await newPdfDoc.embedJpg(jpegBytes);
          const newPage = newPdfDoc.addPage([viewport.width, viewport.height]);
          newPage.drawImage(jpegImage, {
            x: 0,
            y: 0,
            width: viewport.width,
            height: viewport.height,
          });
        }

        if (newPdfDoc.getPageCount() === 0)
          throw new Error(wfError('noPagesProcessed'));
        const pdfBytes = await newPdfDoc.save();
        return {
          type: 'pdf',
          document: newPdfDoc,
          bytes: new Uint8Array(pdfBytes),
          filename: input.filename.replace(/\.pdf$/i, '_greyscale.pdf'),
        };
      }),
    };
  }
}

export class InvertColorsNode extends BaseWorkflowNode {
  readonly category = 'Edit & Annotate' as const;
  readonly icon = 'ph-circle-half';
  readonly description = 'Invert all colors';

  constructor() {
    super('Invert Colors');
    this.addInput('pdf', new ClassicPreset.Input(pdfSocket, 'PDF'));
    this.addOutput('pdf', new ClassicPreset.Output(pdfSocket, 'Inverted PDF'));
  }

  async data(
    inputs: Record<string, SocketData[]>
  ): Promise<Record<string, SocketData>> {
    const pdfInputs = requirePdfInput(inputs, 'Invert Colors');

    return {
      pdf: await processBatch(pdfInputs, async (input) => {
        const newPdfDoc = await PDFDocument.create();
        const pdfjsDoc = await pdfjsLib.getDocument({ data: input.bytes })
          .promise;

        for (let i = 1; i <= pdfjsDoc.numPages; i++) {
          const page = await pdfjsDoc.getPage(i);
          const { canvas, ctx } = await renderColorPage(page, 1.5, i);

          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          applyInvertColors(imageData);
          ctx.putImageData(imageData, 0, 0);

          const pngBytes = await new Promise<Uint8Array>((resolve, reject) =>
            canvas.toBlob((blob) => {
              if (!blob) {
                reject(new Error(wfError('failedToRenderPage', { page: i })));
                return;
              }
              const reader = new FileReader();
              reader.onload = () =>
                resolve(new Uint8Array(reader.result as ArrayBuffer));
              reader.onerror = () =>
                reject(new Error(wfError('invertColorsFailedReadImage')));
              reader.readAsArrayBuffer(blob);
            }, 'image/png')
          );

          const image = await newPdfDoc.embedPng(pngBytes);
          const newPage = newPdfDoc.addPage([image.width, image.height]);
          newPage.drawImage(image, {
            x: 0,
            y: 0,
            width: image.width,
            height: image.height,
          });
        }

        const pdfBytes = await newPdfDoc.save();
        return {
          type: 'pdf',
          document: newPdfDoc,
          bytes: new Uint8Array(pdfBytes),
          filename: input.filename.replace(/\.pdf$/i, '_inverted.pdf'),
        };
      }),
    };
  }
}

export class AdjustColorsNode extends BaseWorkflowNode {
  readonly category = 'Edit & Annotate' as const;
  readonly icon = 'ph-sliders-horizontal';
  readonly description = 'Adjust brightness, contrast, and colors';

  constructor() {
    super('Adjust Colors');
    this.addInput('pdf', new ClassicPreset.Input(pdfSocket, 'PDF'));
    this.addOutput('pdf', new ClassicPreset.Output(pdfSocket, 'Adjusted PDF'));
    this.addControl(
      'brightness',
      new ClassicPreset.InputControl('number', { initial: 0 })
    );
    this.addControl(
      'contrast',
      new ClassicPreset.InputControl('number', { initial: 0 })
    );
    this.addControl(
      'saturation',
      new ClassicPreset.InputControl('number', { initial: 0 })
    );
    this.addControl(
      'hueShift',
      new ClassicPreset.InputControl('number', { initial: 0 })
    );
    this.addControl(
      'temperature',
      new ClassicPreset.InputControl('number', { initial: 0 })
    );
    this.addControl(
      'tint',
      new ClassicPreset.InputControl('number', { initial: 0 })
    );
    this.addControl(
      'gamma',
      new ClassicPreset.InputControl('number', { initial: 1.0 })
    );
    this.addControl(
      'sepia',
      new ClassicPreset.InputControl('number', { initial: 0 })
    );
  }

  async data(
    inputs: Record<string, SocketData[]>
  ): Promise<Record<string, SocketData>> {
    const pdfInputs = requirePdfInput(inputs, 'Adjust Colors');

    const getNum = (key: string, fallback: number) => {
      const ctrl = this.controls[key] as
        | ClassicPreset.InputControl<'number'>
        | undefined;
      return ctrl?.value ?? fallback;
    };

    const settings: AdjustColorsSettings = {
      brightness: getNum('brightness', 0),
      contrast: getNum('contrast', 0),
      saturation: getNum('saturation', 0),
      hueShift: getNum('hueShift', 0),
      temperature: getNum('temperature', 0),
      tint: getNum('tint', 0),
      gamma: getNum('gamma', 1.0),
      sepia: getNum('sepia', 0),
    };

    return {
      pdf: await processBatch(pdfInputs, async (input) => {
        const newPdfDoc = await PDFDocument.create();
        const pdfjsDoc = await pdfjsLib.getDocument({ data: input.bytes })
          .promise;

        for (let i = 1; i <= pdfjsDoc.numPages; i++) {
          const page = await pdfjsDoc.getPage(i);
          const { canvas: renderCanvas, ctx: renderCtx } = await renderColorPage(page, 2.0, i);

          const baseData = renderCtx.getImageData(
            0,
            0,
            renderCanvas.width,
            renderCanvas.height
          );
          const outputCanvas = document.createElement('canvas');
          applyColorAdjustments(baseData, outputCanvas, settings);

          const pngBlob = await new Promise<Blob | null>((resolve) =>
            outputCanvas.toBlob(resolve, 'image/png')
          );

          if (!pngBlob)
            throw new Error(wfError('failedToRenderPageToImage', { page: i }));

          const pngBytes = await pngBlob.arrayBuffer();
          const pngImage = await newPdfDoc.embedPng(pngBytes);
          const origViewport = page.getViewport({ scale: 1.0 });
          const newPage = newPdfDoc.addPage([
            origViewport.width,
            origViewport.height,
          ]);
          newPage.drawImage(pngImage, {
            x: 0,
            y: 0,
            width: origViewport.width,
            height: origViewport.height,
          });
        }

        if (newPdfDoc.getPageCount() === 0)
          throw new Error(wfError('noPagesProcessed'));
        const pdfBytes = await newPdfDoc.save();
        return {
          type: 'pdf',
          document: newPdfDoc,
          bytes: new Uint8Array(pdfBytes),
          filename: input.filename.replace(/\.pdf$/i, '_adjusted.pdf'),
        };
      }),
    };
  }
}

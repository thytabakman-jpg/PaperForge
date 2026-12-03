import type { PDFDocument as PDFLibDocument } from 'pdf-lib';
import type { PDFDocumentProxy } from 'pdfjs-dist';

interface PdfDocumentState {
  file: File | null;
  pdfDoc: PDFLibDocument | null;
}

interface CountedPdfDocumentState extends PdfDocumentState {
  totalPages: number;
}

export interface AddBlankPageState extends PdfDocumentState {}
export interface CombineSinglePageState extends PdfDocumentState {}
export interface DividePagesState extends CountedPdfDocumentState {}

export interface DeletePagesState extends CountedPdfDocumentState {
  pdfJsDoc: PDFDocumentProxy | null;
  pagesToDelete: Set<number>;
}

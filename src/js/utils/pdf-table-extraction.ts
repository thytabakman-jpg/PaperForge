import type { PyMuPDFInstance, PyMuPDFPage } from '@/types';

type PdfTable = ReturnType<PyMuPDFPage['findTables']>[number];

export async function visitPdfTables(
  engine: Pick<PyMuPDFInstance, 'open'>,
  file: Blob,
  visit: (table: PdfTable, page: number, tableIndex: number) => void,
  onPage?: (page: number, pageCount: number) => void
): Promise<void> {
  const doc = await engine.open(file);
  try {
    const pageCount = doc.pageCount;
    for (let i = 0; i < pageCount; i++) {
      onPage?.(i + 1, pageCount);
      const tables = doc.getPage(i).findTables();
      tables.forEach((table, index) => visit(table, i + 1, index + 1));
    }
  } finally {
    doc.close();
  }
}

export function tableToCsv(rows: (string | null)[][]): string {
  return rows
    .map((row) =>
      row
        .map((cell) => {
          const str = String(cell ?? '');
          if (str.includes(',') || str.includes('"') || str.includes('\n')) {
            return `"${str.replace(/"/g, '""')}"`;
          }
          return str;
        })
        .join(',')
    )
    .join('\n');
}

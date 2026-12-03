import { describe, expect, it, vi } from 'vitest';
import type { PyMuPDFInstance } from '@/types';
import { tableToCsv, visitPdfTables } from '../js/utils/pdf-table-extraction.js';

function makeEngine() {
  const tables = [
    [{ rows: [['a']], markdown: 'a', rowCount: 1, colCount: 1 }],
    [],
    [
      { rows: [['b']], markdown: 'b', rowCount: 1, colCount: 1 },
      { rows: [['c']], markdown: 'c', rowCount: 1, colCount: 1 },
    ],
  ];
  const close = vi.fn();
  const open = vi.fn(async () => ({
    pageCount: tables.length,
    getPage: (index: number) => ({ findTables: () => tables[index] }),
    close,
  }));
  return { engine: { open } as unknown as Pick<PyMuPDFInstance, 'open'>, close, open };
}

describe('shared PDF table extraction', () => {
  it('preserves page and table order, progress and cleanup', async () => {
    const { engine, close } = makeEngine();
    const visits: unknown[] = [];
    const progress: unknown[] = [];
    await visitPdfTables(engine, new Blob(), (table, page, index) => {
      visits.push([table.rows, page, index]);
    }, (page, total) => progress.push([page, total]));
    expect(visits).toEqual([[[['a']], 1, 1], [[['b']], 3, 1], [[['c']], 3, 2]]);
    expect(progress).toEqual([[1, 3], [2, 3], [3, 3]]);
    expect(close).toHaveBeenCalledTimes(1);
  });

  it('closes the document when a visitor fails', async () => {
    const { engine, close } = makeEngine();
    await expect(visitPdfTables(engine, new Blob(), () => {
      throw new Error('visitor failed');
    })).rejects.toThrow('visitor failed');
    expect(close).toHaveBeenCalledTimes(1);
  });

  it('escapes CSV cells consistently and preserves null and empty cells', () => {
    expect(tableToCsv([['a,b', 'a"b', 'a\nb', null, ''], ['plain']]))
      .toBe('"a,b","a""b","a\nb",,\nplain');
    expect(tableToCsv([])).toBe('');
  });
});

/** Page-range policies. Preserve each tool's existing validation and indexing. */

// Workflow selection: unique, sorted, zero-based pages.
export function parsePageRange(rangeStr: string, totalPages: number): number[] {
  return Array.from(parseDeletePages(rangeStr, totalPages), (page) => page - 1)
    .sort((a, b) => a - b);
}

// Deletion: unique, one-based pages in input order, with permissive bounds.
export function parseDeletePages(str: string, totalPages: number): Set<number> {
  const pages = new Set<number>();
  const parts = str.split(',').map((s) => s.trim());

  for (const part of parts) {
    if (part.includes('-')) {
      const [startStr, endStr] = part.split('-');
      const start = Math.max(1, parseInt(startStr, 10) || 1);
      const end = Math.min(totalPages, parseInt(endStr, 10) || totalPages);
      for (let i = start; i <= end; i++) pages.add(i);
    } else {
      const page = parseInt(part, 10);
      if (page >= 1 && page <= totalPages) pages.add(page);
    }
  }

  return pages;
}

// Splitting: ordered, zero-based groups; invalid groups are skipped.
export function parseRangeGroups(
  input: string,
  totalPages: number
): { groups: number[][]; indices: number[] } {
  const groups: number[][] = [];
  const indices: number[] = [];

  for (const range of input.split(',')) {
    const trimmedRange = range.trim();
    if (!trimmedRange) continue;

    const groupIndices: number[] = [];
    if (trimmedRange.includes('-')) {
      const [start, end] = trimmedRange.split('-').map(Number);
      if (
        !Number.isInteger(start) ||
        !Number.isInteger(end) ||
        start < 1 ||
        end > totalPages ||
        start > end
      )
        continue;
      for (let i = start; i <= end; i++) groupIndices.push(i - 1);
    } else {
      const pageNum = Number(trimmedRange);
      if (!Number.isInteger(pageNum) || pageNum < 1 || pageNum > totalPages)
        continue;
      groupIndices.push(pageNum - 1);
    }

    if (groupIndices.length > 0) {
      groups.push(groupIndices);
      indices.push(...groupIndices);
    }
  }

  return { groups, indices };
}

// Printing: strict, ordered, one-based pages; descending ranges are valid.
export function parsePrintPageRange(text: string, total: number): number[] {
  const out: number[] = [];
  const parts = text.split(',').map((p) => p.trim());
  if (!parts.some(Boolean))
    throw new RangeError('Enter the pages to print, like 1-3, 5');
  for (const part of parts) {
    if (!part) continue;
    const m = /^(\d+)\s*(?:-\s*(\d+))?$/.exec(part);
    if (!m) throw new RangeError(`"${part}" isn't a page or a range, like 1-3`);
    const a = Number(m[1]);
    const b = m[2] === undefined ? a : Number(m[2]);
    for (const n of [a, b])
      if (n < 1 || n > total)
        throw new RangeError(
          total === 1
            ? 'This document has 1 page'
            : `Pages go from 1 to ${total}`
        );
    const step = a <= b ? 1 : -1;
    for (let n = a; n !== b + step; n += step) out.push(n);
  }
  return out;
}

// General tool selection: empty input means all pages; invalid entries are skipped.
export function parsePageRanges(
  rangeString: string,
  totalPages: number
): number[] {
  if (!rangeString || rangeString.trim() === '') {
    return Array.from({ length: totalPages }, (_, i) => i);
  }

  const indices = new Set<number>();
  const parts = rangeString.split(',');

  for (const part of parts) {
    const trimmedPart = part.trim();
    if (!trimmedPart) continue;

    if (trimmedPart.includes('-')) {
      const [start, end] = trimmedPart.split('-').map(Number);
      if (
        isNaN(start) ||
        isNaN(end) ||
        start < 1 ||
        end > totalPages ||
        start > end
      ) {
        console.warn(`Invalid range skipped: ${trimmedPart}`);
        continue;
      }

      for (let i = start; i <= end; i++) {
        indices.add(i - 1);
      }
    } else {
      const pageNum = Number(trimmedPart);

      if (isNaN(pageNum) || pageNum < 1 || pageNum > totalPages) {
        console.warn(`Invalid page number skipped: ${trimmedPart}`);
        continue;
      }
      indices.add(pageNum - 1);
    }
  }

  return Array.from(indices).sort((a, b) => a - b);
}

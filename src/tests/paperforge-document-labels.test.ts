import { describe, expect, it } from 'vitest';
import { folderHints, formatBytes } from '../acro/document-labels';

describe('document labels', () => {
  it('leaves unique names and entries without paths unlabelled', () => {
    expect(folderHints([{ name: 'a.pdf', path: '/one/a.pdf' }, { name: 'b.pdf' }])).toEqual(['', '']);
  });

  it('distinguishes matching names across Windows and POSIX paths', () => {
    expect(folderHints([
      { name: 'Resume.pdf', path: 'C:\\Acme\\Shared\\Resume.pdf' },
      { name: 'resume.pdf', path: '/Globex/Shared/resume.pdf' },
    ])).toEqual(['Acme', 'Globex']);
  });

  it('preserves the existing size labels', () => {
    expect([0, 1, 1024, 10240, 1048576].map(formatBytes)).toEqual(['0 KB', '1 B', '1.0 KB', '10 KB', '1.0 MB']);
  });
});

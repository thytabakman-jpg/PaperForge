import { afterEach, describe, expect, it, vi } from 'vitest';
import { downloadFile, readFileAsArrayBuffer } from '../js/utils/file-io';

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('shared file I/O lifecycle', () => {
  it('downloads with the requested filename and releases the temporary resources', () => {
    const blob = new Blob(['PDF']);
    const createObjectURL = vi.fn(() => 'blob:test');
    const revokeObjectURL = vi.fn();
    vi.stubGlobal('URL', { createObjectURL, revokeObjectURL });
    const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (this: HTMLAnchorElement) {
      expect(this.isConnected).toBe(true);
      expect(this.download).toBe('report.pdf');
      expect(this.getAttribute('href')).toBe('blob:test');
    });
    downloadFile(blob, 'report.pdf');
    expect(click).toHaveBeenCalledOnce();
    expect(createObjectURL).toHaveBeenCalledWith(blob);
    expect(revokeObjectURL).toHaveBeenCalledWith('blob:test');
    expect(document.querySelector('a[download]')).toBeNull();
  });

  it('releases both resources when the download click fails', () => {
    const revokeObjectURL = vi.fn();
    vi.stubGlobal('URL', { createObjectURL: () => 'blob:test', revokeObjectURL });
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {
      throw new Error('download failed');
    });
    expect(() => downloadFile(new Blob(['PDF']), 'report.pdf')).toThrow('download failed');
    expect(revokeObjectURL).toHaveBeenCalledWith('blob:test');
    expect(document.querySelector('a[download]')).toBeNull();
  });

  it('reads a Blob as an ArrayBuffer', async () => {
    const data = await readFileAsArrayBuffer(new Blob(['PDF']));
    expect(data).not.toBeNull();
    expect(Array.from(new Uint8Array(data!))).toEqual([80, 68, 70]);
  });

  it('rejects an aborted file read rather than leaving it pending', async () => {
    vi.spyOn(FileReader.prototype, 'readAsArrayBuffer').mockImplementation(function (this: FileReader) {
      this.dispatchEvent(new Event('abort'));
    });
    await expect(readFileAsArrayBuffer(new Blob())).rejects.toMatchObject({ name: 'AbortError' });
  });
});

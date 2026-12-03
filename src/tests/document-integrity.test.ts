import { describe, expect, it, vi } from 'vitest';
import { fingerprint, hasSignatures } from '../acro/document-integrity';

describe('document integrity inspection', () => {
  it('recognizes the signature marker anywhere in the file bytes', () => {
    const bytes = (text: string) => new TextEncoder().encode(text);
    expect(hasSignatures(bytes('%PDF /NotARange /ByteRange [0 100]'))).toBe(true);
    expect(hasSignatures(bytes('/ByteRange'))).toBe(true);
    expect(hasSignatures(bytes('/ByteRan'))).toBe(false);
    expect(hasSignatures(bytes('/ByteRangx'))).toBe(false);
    expect(hasSignatures(new Uint8Array())).toBe(false);
  });

  it('formats SHA-256 digest bytes and handles an unavailable digest', async () => {
    const digest = vi.fn().mockResolvedValue(
      Uint8Array.from({ length: 32 }, (_, i) => i).buffer
    );
    vi.stubGlobal('crypto', { subtle: { digest } });
    try {
      const data = new Uint8Array([1, 2, 3]);
      expect(await fingerprint(data)).toBe(
        '000102030405060708090a0b0c0d0e0f101112131415161718191a1b1c1d1e1f'
      );
      expect(digest).toHaveBeenCalledWith('SHA-256', data);
      digest.mockRejectedValueOnce(new Error('unavailable'));
      expect(await fingerprint(data)).toBeUndefined();
    } finally {
      vi.unstubAllGlobals();
    }
  });
});

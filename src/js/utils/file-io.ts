export const downloadFile = (blob: Blob, filename: string): void => {
  const a = document.createElement('a');
  const url = URL.createObjectURL(blob);
  try {
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
  } finally {
    a.remove();
    URL.revokeObjectURL(url);
  }
};

export const readFileAsArrayBuffer = (
  file: Blob
): Promise<ArrayBuffer | null> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as ArrayBuffer | null);
    reader.onerror = (error) => reject(error);
    reader.onabort = () => reject(new DOMException('File read aborted', 'AbortError'));
    reader.readAsArrayBuffer(file);
  });
};

export function uint8ArrayToBase64(bytes: Uint8Array): string {
  const CHUNK_SIZE = 0x8000;
  const chunks: string[] = [];
  for (let i = 0; i < bytes.length; i += CHUNK_SIZE) {
    const chunk = bytes.subarray(i, Math.min(i + CHUNK_SIZE, bytes.length));
    chunks.push(String.fromCharCode(...chunk));
  }
  return btoa(chunks.join(''));
}

/**
 * Returns a sanitized PDF filename.
 *
 * The provided filename is processed as follows:
 * - Removes a trailing `.pdf` file extension (case-insensitive)
 * - Trims leading and trailing whitespace
 * - Truncates the name to a maximum of 80 characters
 *
 * @param filename The original filename (including extension)
 * @returns The sanitized filename without the `.pdf` extension, limited to 80 characters
 */
export function getCleanPdfFilename(filename: string): string {
  let clean = filename.replace(/\.pdf$/i, '').trim();
  if (clean.length > 80) {
    clean = clean.slice(0, 80);
  }
  return clean;
}

/** Byte-level document inspection, independent of workspace state and UI. */
/** SHA-256 of a file's contents; undefined if it can't be read */
export async function fingerprint(
  data: Blob | Uint8Array<ArrayBuffer>
): Promise<string | undefined> {
  try {
    const bytes = data instanceof Blob ? await data.arrayBuffer() : data;
    const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
    return Array.from(digest, (b) => b.toString(16).padStart(2, '0')).join('');
  } catch {
    return undefined;
  }
}

/** A signature dictionary's byte range is in the file */
export function hasSignatures(bytes: Uint8Array): boolean {
  const marker = [...'/ByteRange'].map((c) => c.charCodeAt(0));
  outer: for (let i = bytes.indexOf(marker[0]); i >= 0; ) {
    for (let k = 1; k < marker.length; k++)
      if (bytes[i + k] !== marker[k]) {
        i = bytes.indexOf(marker[0], i + 1);
        continue outer;
      }
    return true;
  }
  return false;
}

import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const sourceRoot = 'pdfjs-viewer/';
const targetRoot = 'pdfjs-annotation-viewer/web/';
const assetPattern = /^(cmaps|images|standard_fonts)\/[A-Za-z0-9._-]+$/;

/** Restore only the byte-identical paths retired from the annotation viewer.
 *  Keep both upstream viewer distributions and their URL contracts intact.
 */
export function sharedPdfjsAssets(manifest) {
  const aliases = new Map();
  for (const [relative, sha] of Object.entries(manifest)) {
    if (
      !assetPattern.test(relative) ||
      ['.', '..'].includes(relative.split('/').at(-1)) ||
      !/^[a-f0-9]{40}$/.test(sha)
    ) {
      throw new Error(`Invalid shared PDF.js asset: ${relative}`);
    }
    aliases.set(targetRoot + relative, { source: sourceRoot + relative, sha });
  }
  let publicDir;
  let base;
  function readVerified({ source, sha }) {
    const bytes = readFileSync(join(publicDir, source));
    const actual = createHash('sha1')
      .update(`blob ${bytes.length}\0`)
      .update(bytes)
      .digest('hex');
    if (actual !== sha) throw new Error(`Shared PDF.js asset changed: ${source}`);
    return bytes;
  }
  return {
    name: 'shared-pdfjs-assets',
    configResolved(config) {
      publicDir = config.publicDir;
      base = config.base.startsWith('/') ? config.base : '/';
      if (!publicDir) throw new Error('Shared PDF.js assets require publicDir');
      for (const asset of aliases.values()) readVerified(asset);
    },
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const url = req.url || '';
        const query = url.indexOf('?');
        const pathname = query === -1 ? url : url.slice(0, query);
        const asset = pathname.startsWith(base)
          ? aliases.get(pathname.slice(base.length))
          : undefined;
        if (asset) {
          req.url = base + asset.source + (query === -1 ? '' : url.slice(query));
        }
        next();
      });
    },
    generateBundle() {
      for (const [fileName, asset] of aliases) {
        this.emitFile({ type: 'asset', fileName, source: readVerified(asset) });
      }
    },
  };
}

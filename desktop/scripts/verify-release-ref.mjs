import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url)));
const lock = JSON.parse(readFileSync(new URL('../package-lock.json', import.meta.url)));
assert.equal(pkg.name, 'paperforge');
assert.equal(pkg.version, lock.version);
assert.equal(pkg.version, lock.packages[''].version);

const ref = process.argv[2] || process.env.GITHUB_REF;
assert.ok(ref, 'Pass the exact GitHub ref');
if (ref.startsWith('refs/tags/')) {
  assert.equal(ref, `refs/tags/v${pkg.version}`, 'Release tag must match the PaperForge desktop version');
}

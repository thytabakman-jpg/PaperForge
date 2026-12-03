import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const script = fileURLToPath(new URL('./release.js', import.meta.url));
const root = fileURLToPath(new URL('../', import.meta.url));

for (const increment of ['patch', 'minor', 'major', 'invalid']) {
  test('legacy release command is non-mutating: ' + increment, (t) => {
    const cwd = mkdtempSync(join(tmpdir(), 'paperforge-release-'));
    t.after(() => rmSync(cwd, { recursive: true, force: true }));
    mkdirSync(join(cwd, 'desktop'));
    const fixtures = {
      'package.json': '{"version":"2.8.11"}',
      'package-lock.json': '{"version":"2.8.11"}',
      'desktop/package.json': '{"version":"1.0.0"}',
      'desktop/package-lock.json': '{"version":"1.0.0"}',
    };
    for (const [path, value] of Object.entries(fixtures)) writeFileSync(join(cwd, path), value);
    const result = spawnSync(process.execPath, [script, increment], { cwd, encoding: 'utf8' });
    assert.equal(result.status, 1);
    for (const [path, value] of Object.entries(fixtures)) assert.equal(readFileSync(join(cwd, path), 'utf8'), value);
    assert.deepEqual(readdirSync(cwd).sort(), ['desktop', 'package-lock.json', 'package.json']);
    if (increment === 'invalid') assert.match(result.stderr, /Invalid version increment/);
    else {
      assert.ok(result.stderr.includes('npm --prefix desktop version ' + increment + ' --no-git-tag-version --ignore-scripts'));
      assert.match(result.stderr, /docs\/BUILDING\.md/);
    }
  });
}

test('root release aliases route only through the compatibility guard', () => {
  const { scripts } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
  assert.equal(scripts.release, 'node scripts/release.js patch');
  assert.equal(scripts['release:minor'], 'node scripts/release.js minor');
  assert.equal(scripts['release:major'], 'node scripts/release.js major');
  assert.equal(Object.hasOwn(scripts, 'obfuscate'), false);
});

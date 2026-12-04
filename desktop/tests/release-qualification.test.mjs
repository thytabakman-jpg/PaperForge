import assert from 'node:assert/strict';
import { test } from 'node:test';
import { requiredWorkflows, verifyQualification } from '../scripts/verify-release-qualification.mjs';

const sha = 'a'.repeat(40);
const run = (overrides = {}) => ({
  head_sha: sha, head_branch: 'main', event: 'push',
  status: 'completed', conclusion: 'success', run_number: 1, run_attempt: 1,
  html_url: 'https://github.com/example/example/actions/runs/1', ...overrides,
});
const verify = (runs) => verifyQualification(runs, sha, 'tests.yml');

test('all three qualification workflows are required', () => {
  assert.deepEqual(requiredWorkflows, ['tests.yml', 'macos.yml', 'release.yml']);
});
test('accepts a successful main push for the exact commit', () => {
  assert.equal(verify([run()]), run().html_url);
});
test('rejects missing, unrelated, pull request, and manual results', () => {
  for (const runs of [[], [run({ head_sha: 'b'.repeat(40) })],
    [run({ head_branch: 'feature' })], [run({ event: 'pull_request' })],
    [run({ event: 'workflow_dispatch' })]]) assert.throws(() => verify(runs));
});
test('rejects unsuccessful and unfinished qualification', () => {
  for (const conclusion of ['failure', 'cancelled', 'skipped', 'neutral']) {
    assert.throws(() => verify([run({ conclusion })]));
  }
  assert.throws(() => verify([run({ status: 'in_progress', conclusion: null })]));
});
test('newer failed run supersedes earlier success', () => {
  assert.throws(() => verify([run(), run({ run_number: 2, conclusion: 'failure' })]));
});
test('newer attempt supersedes earlier failed attempt', () => {
  assert.equal(verify([run({ conclusion: 'failure' }), run({ run_attempt: 2 })]), run().html_url);
});

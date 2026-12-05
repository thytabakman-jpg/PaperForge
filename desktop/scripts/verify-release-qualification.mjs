import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';

// Qualify the exact source revision, not a nearby PR or another main commit.
export const requiredWorkflows = ['tests.yml', 'macos.yml', 'release.yml'];

export function verifyQualification(runs, sha, workflow) {
  const matching = runs.filter(
    (run) => run.head_sha === sha && run.head_branch === 'main' && run.event === 'push'
  );
  matching.sort((a, b) => b.run_number - a.run_number || b.run_attempt - a.run_attempt);
  const latest = matching[0];
  assert.ok(latest, workflow + ': no main-push qualification for ' + sha);
  assert.equal(latest.status, 'completed', workflow + ': qualification not completed');
  assert.equal(latest.conclusion, 'success', workflow + ': qualification did not succeed');
  return latest.html_url;
}

async function main() {
  const { GITHUB_SHA: sha, GITHUB_REPOSITORY: repository, GH_TOKEN: token } = process.env;
  assert.match(sha || '', /^[0-9a-f]{40}$/);
  assert.match(repository || '', /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/);
  assert.ok(token, 'Missing read-only GitHub Actions token');
  const api = process.env.GITHUB_API_URL || 'https://api.github.com';
  for (const workflow of requiredWorkflows) {
    const url = new URL(api + '/repos/' + repository + '/actions/workflows/' + workflow + '/runs');
    url.search = new URLSearchParams({ branch: 'main', event: 'push', head_sha: sha, per_page: '100' });
    const response = await fetch(url, {
      headers: { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json' },
    });
    assert.ok(response.ok, workflow + ': Actions API returned ' + response.status);
    const result = await response.json();
    assert.ok(Array.isArray(result.workflow_runs), workflow + ': missing workflow results');
    console.log(workflow + ': ' + verifyQualification(result.workflow_runs, sha, workflow));
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main();
}

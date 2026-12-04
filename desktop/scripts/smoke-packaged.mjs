/**
 * Run the actual installed package with the release fixture, not Electron's
 * development entry point. DevTools is local and enabled only for this process.
 */
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join, resolve } from 'node:path';
import puppeteer from 'puppeteer-core';

const [exe, fixture] = process.argv.slice(2);
assert.ok(exe && fixture, 'Pass the packaged executable and PDF fixture');
const profile = mkdtempSync(join(tmpdir(), 'paperforge-smoke-'));
const child = spawn(
  resolve(exe),
  ['--remote-debugging-port=0', `--user-data-dir=${profile}`, resolve(fixture)],
  { stdio: ['ignore', 'pipe', 'pipe'] }
);
child.stdout.pipe(process.stdout);
child.stderr.pipe(process.stderr);
const exited = Promise.race([once(child, 'exit'), once(child, 'error')]);
let browser;
let timer;
try {
  const endpoint = await Promise.race([
    new Promise((accept) => {
      let buffered = '';
      child.stderr.on('data', (data) => {
        buffered = (buffered + data).slice(-8192);
        const match = buffered.match(/DevTools listening on (ws:\/\/127\.0\.0\.1:\d+\/devtools\/browser\/[\w-]+)/);
        if (match) accept(match[1]);
      });
    }),
    exited.then(() => { throw new Error('Installed PaperForge exited before startup'); }),
    new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('Installed PaperForge did not start')), 45000); }),
  ]);
  clearTimeout(timer);
  browser = await puppeteer.connect({ browserWSEndpoint: endpoint, protocolTimeout: 15000 });
  const target = await browser.waitForTarget((t) => t.url() === 'app://paperwing/app.html', { timeout: 30000 });
  const page = await target.page();
  assert.ok(page, 'The installed app must expose the PaperForge workspace');
  await page.waitForFunction((name) => Boolean(window.paperwing) &&
    Array.from(document.querySelectorAll('#tabs .tab:not(.tab-home)')).some(
      (tab) => tab.textContent.includes(name)
    ), { timeout: 30000 }, basename(fixture));
  console.log(`Installed PaperForge opened ${basename(fixture)} in its real PDF workspace.`);
} finally {
  clearTimeout(timer);
  browser?.disconnect();
  if (child.pid && child.exitCode === null && child.signalCode === null) {
    child.kill('SIGKILL');
    await exited.catch(() => {});
  }
  rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}

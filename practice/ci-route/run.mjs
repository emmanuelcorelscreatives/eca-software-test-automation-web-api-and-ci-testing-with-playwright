import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { summarize } from './report.mjs';

const here = fileURLToPath(new URL('.', import.meta.url));
const require = createRequire(import.meta.url);
const [mode, label, ...extra] = process.argv.slice(2);
if (!['build', 'confirmed', 'pending'].includes(mode) || !/^[a-z0-9-]{1,40}$/.test(label ?? '') || extra.length)
  throw Error('Usage: node practice/ci-route/run.mjs build|confirmed|pending NEW-LABEL');
const tool = require('@playwright/test/package.json').version;
if (tool !== '1.64.1' || process.versions.node.split('.')[0] !== '24') throw Error('Requires cached Node 24 / Playwright 1.64.1');
const root = resolve(here, '../../test-results/offline-ci');
mkdirSync(root, { recursive: true });
const run = resolve(root, label);
mkdirSync(run); // Refuse reuse; failing evidence remains separate.
mkdirSync(resolve(run, 'dist'));
const built = resolve(run, 'dist/index.html');
copyFileSync(resolve(here, `src/${mode === 'build' ? 'booking' : 'checkout'}.html`), built);
const buildSha256 = createHash('sha256').update(readFileSync(built)).digest('hex');
const git = spawnSync('git', ['-C', here, 'rev-parse', '--verify', 'HEAD'], { encoding: 'utf8', timeout: 2000 });
const head = git.status === 0 ? git.stdout.trim() : '';
const identity = { kind: 'local (not Actions)', mode, label, checkedOutHead: /^[a-f0-9]{40,64}$/.test(head) ? head : null,
  buildSha256, node: process.version, playwright: tool };
// HEAD is context only, not a claim that the working tree is clean.
writeFileSync(resolve(run, 'build.json'), JSON.stringify(identity, null, 2) + '\n');
const test = spawnSync(process.execPath, [require.resolve('@playwright/test/cli'), 'test', '-c', resolve(here, 'playwright.config.ts')], {
  cwd: here, stdio: 'inherit', timeout: 85_000,
  env: { ...process.env, OFFLINE_RUN: run, OFFLINE_MODE: mode, CI: '1' },
});
const rc = test.status ?? 2;
const note = summarize(run, identity);
writeFileSync(resolve(run, 'summary.md'), note.text);
writeFileSync(resolve(run, 'result.json'), JSON.stringify({ testExit: rc, summaryAvailable: note.available, signal: test.signal, spawnError: test.error?.code ?? null }, null, 2) + '\n');
console.log(note.text);
process.exitCode = rc || (note.available ? 0 : 2);

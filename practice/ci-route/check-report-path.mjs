import { fileURLToPath } from 'node:url';
import { statSync } from 'node:fs';
import { resolve } from 'node:path';
export function checkPath(run, candidate) {
  if (!['reports/playwright/', 'playwright-report/'].includes(candidate)) throw Error('Choose one of the two prepared case paths');
  try { return statSync(resolve(run, candidate, 'index.html')).isFile(); }
  catch (error) { if (error.code === 'ENOENT') return false; throw error; }
}
const [label, candidate] = process.argv.slice(2);
if (!/^[a-z0-9-]{1,40}$/.test(label ?? '')) throw Error('Use a local run label');
const ok = checkPath(fileURLToPath(new URL(`../../test-results/offline-ci/${label}/`, import.meta.url)), candidate);
console.log(ok ? `Found a local index at ${candidate}index.html; no upload attempted.` : `No local report index at ${candidate}index.html.`);
process.exitCode = ok ? 0 : 1;

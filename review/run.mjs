import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const require = createRequire(import.meta.url);
const selectors = {
  list: ['--list'], primary: ['-g', 'primary:'], unavailable: ['-g', 'unavailable:'],
  full: [], repeat: ['-g', 'primary:', '--repeat-each=3'], access: ['-g', 'access:'],
  'stored-defect': ['-g', 'primary:'], 'visual-defect': ['-g', 'visual:'],
  'visual-reference': ['-g', 'visual:', '--update-snapshots=missing'],
};
const [selection, label, ...extra] = process.argv.slice(2);
if (!Object.hasOwn(selectors, selection) || !/^[a-z0-9-]{1,36}$/.test(label ?? '') || extra.length)
  throw new Error('Usage: node review/run.mjs list|primary|unavailable|full|repeat|access|stored-defect|visual-defect|visual-reference NEW-LABEL');
const pw = require('@playwright/test/package.json').version;
if (pw !== '1.64.1' || process.versions.node.split('.')[0] !== '24') throw new Error('Requires cached Node 24 and Playwright 1.64.1');
const base = resolve(root, 'test-results/capstone');mkdirSync(base, { recursive: true });
const out = resolve(base,label);mkdirSync(out);
const git = spawnSync('git', ['-C', root, 'rev-parse', '--show-toplevel', 'HEAD'], { encoding:'utf8',timeout:2000 });
const [top, head] = git.stdout?.trim().split('\n') ?? [];
const hash = p => createHash('sha256').update(readFileSync(resolve(root,p))).digest('hex');
const application = Object.fromEntries(['lab/app/booking.mjs','lab/app/index.html','lab/app/quality/checkout.html','lab/app/quality/todo.html','practice/stage2/server.mjs'].map(p=>[p,hash(p)]));
const build = createHash('sha256').update(JSON.stringify(application)).digest('hex');
const testSource = Object.fromEntries(['review/run.mjs','review/playwright.config.ts','review/tests/booking.spec.ts','review/tests/access.spec.ts','review/tests/fixtures.ts','package-lock.json'].map(p=>[p,hash(p)]));
const cli = require.resolve('@playwright/test/cli');
const args = ['test', '-c', 'review/playwright.config.ts', ...selectors[selection]];
const meta = { source:'local only; no deployed build', selection,label,build,application,testSource,
  headContext: git.status === 0 && top === root ? head : null, node:process.version,playwright:pw,
  platform:process.platform,arch:process.arch, started:new Date().toISOString(), command:`node review/run.mjs ${selection} ${label}`, arguments:args };
writeFileSync(resolve(out,'run.json'),JSON.stringify(meta,null,2)+'\n');
const result = spawnSync(process.execPath,[cli,...args],{cwd:root,stdio:'inherit',timeout:100_000,
  env:{...process.env,CAPSTONE_OUT:out,CAPSTONE_SCENARIO:selection,CI:'1'}});
const exit = result.status ?? 2;
writeFileSync(resolve(out,'exit.json'),JSON.stringify({exit,signal:result.signal,spawnError:result.error?.code??null,ended:new Date().toISOString()},null,2)+'\n');
process.exitCode = exit;

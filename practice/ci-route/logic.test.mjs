import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gate } from './policy.mjs';
import { summarize } from './report.mjs';

const build = 'classroom-B', environment = 'paper-case';
function card() {
  return { build, environment, advisory:'passed', mandatory:Object.fromEntries(
    ['checkout','authorization','payment','smoke'].map(name => [name,{build,environment,evidence:`paper-${name}`,outcome:'passed'}])) };
}
const cases = [
  ['all checks have scoped passing evidence', () => {}, 'PROCEED'],
  ['confirmed hard stop', e => {e.hardStop = true;}, 'BLOCK: confirmed hard stop'],
  ['unresolved checkout failure', e => {e.mandatory.checkout.outcome = 'failed';}, 'BLOCK: checkout failed'],
  ['retry recovery is not clean evidence', e => {e.mandatory.checkout.outcome = 'flaky';}, 'BLOCK: checkout flaky'],
  ['mandatory test never ran', e => {delete e.mandatory.checkout;}, 'BLOCK: checkout evidence missing'],
  ['evidence is for a different build', e => {e.mandatory.smoke.build = 'classroom-A';}, 'BLOCK: smoke evidence missing'],
  ['advisory gap requires a record', e => {e.advisory = 'missing';}, 'HOLD'],
  ['advisory gap disposition recorded', e => {e.advisory = 'missing'; e.advisoryReview = {risk:'panel unreviewed', owner:'visual reviewer', date:'next review'};}, 'PROCEED'],
];
for (const [name, change, expected] of cases) test(name, () => {
  const e = card(); change(e); assert.ok(gate(e).startsWith(expected), gate(e));
});

test('missing and malformed result are not an application pass', () => {
  const root = fileURLToPath(new URL('../../test-results/', import.meta.url));
  mkdirSync(root, {recursive:true});
  const dir = mkdtempSync(resolve(root,'offline-ci-summary-'));
  try {
    assert.equal(summarize(dir, {}).available, false);
    writeFileSync(resolve(dir,'reporting-results.json'), '{}');
    assert.equal(summarize(dir, {}).available, false);
    writeFileSync(resolve(dir,'reporting-results.json'), JSON.stringify({stats:{expected:0,unexpected:1,flaky:1,skipped:1},suites:[{title:'outer',suites:[{title:'inner',specs:[{title:'checkout',file:'case.spec.ts',line:5,tests:[{status:'unexpected',projectName:'chromium'}]}]}]}]}));
    const note = summarize(dir, {});
    assert.equal(note.available, true);
    assert.match(note.text, /unexpected: 1; flaky: 1; skipped: 1/);
    assert.match(note.text, /chromium: outer — inner — checkout \(case.spec.ts:5\)/);
  } finally { rmSync(dir,{recursive:true,force:true}); }
});

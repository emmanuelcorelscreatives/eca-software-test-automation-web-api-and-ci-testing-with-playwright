import { readFileSync } from 'node:fs';
import { join } from 'node:path';
const clean = v => String(v ?? '').replace(/[^\p{L}\p{N} /:.—_-]/gu, ' ').slice(0, 180);
export function summarize(run, identity) {
  const header = `# Local Playwright result (not Actions)\n\nLabel: ${clean(identity.label)}; input: ${clean(identity.mode)}.\n\nHEAD context: ${clean(identity.checkedOutHead ?? 'not available')}; built SHA-256: ${clean(identity.buildSha256)}.\n`;
  try {
    const report = JSON.parse(readFileSync(join(run,'reporting-results.json'),'utf8'));
    const keys = ['expected','unexpected','flaky','skipped'];
    if (!Array.isArray(report.suites) || !keys.every(k => Number.isSafeInteger(report.stats?.[k]) && report.stats[k] >= 0)) throw Error('Unusable report shape');
    const lines = [];
    function visit(suite, parents = []) {
      const titles = [...parents, suite.title].filter(Boolean);
      for (const spec of suite.specs ?? []) for (const t of spec.tests ?? []) {
        if (t.status === 'unexpected') lines.push(`- ${clean(t.projectName || 'default')}: ${clean([...titles,spec.title].join(' — '))} (${clean(spec.file || suite.file)}:${clean(spec.line)})`);
      }
      for (const child of suite.suites ?? []) visit(child, titles);
    }
    for (const s of report.suites) visit(s);
    return {available:true, text:header + `\n${keys.map(k => `${k}: ${report.stats[k]}`).join('; ')}.\n\n## Unexpected outcomes\n${lines.length ? lines.join('\n') : '- None reported.'}\n\nInspect the local playwright-report folder if present; no upload was attempted.\n`};
  } catch {
    return {available:false, text:header + '\nNo usable Playwright result file. Inspect the test step; no application result inferred.\n'};
  }
}

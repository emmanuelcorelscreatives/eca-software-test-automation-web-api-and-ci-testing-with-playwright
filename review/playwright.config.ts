import { defineConfig } from '@playwright/test';
import { join } from 'node:path';
const run = process.env.CAPSTONE_OUT;
if (!run) throw new Error('Use node review/run.mjs to reserve a fresh evidence directory');
export default defineConfig({
  testDir: './tests', workers: 1, retries: 0, forbidOnly: true,
  timeout: 15_000, globalTimeout: 85_000, expect: { timeout: 2500 },
  outputDir: join(run, 'artifacts'),
  reporter: [['list'], ['json', { outputFile: join(run, 'results.json') }],
    ['html', { outputFolder: join(run, 'report'), open: 'never' }]],
  snapshotPathTemplate: '{testDir}/../baselines/{projectName}/{arg}{ext}',
  updateSnapshots: 'none',
  use: { serviceWorkers: 'block', trace: 'off', video: 'off', screenshot: 'off' },
  projects: [{ name: 'capstone-chromium', use: { browserName: 'chromium', viewport: { width: 800, height: 600 }, deviceScaleFactor: 1, locale: 'en-US', timezoneId: 'UTC', colorScheme: 'light' } }],
});

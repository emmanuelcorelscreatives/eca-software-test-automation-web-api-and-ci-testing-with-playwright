import { defineConfig } from '@playwright/test';

const run = process.env.STAGE6_RUN ?? 'local';
if (!/^[a-z0-9-]{1,48}$/.test(run)) throw new Error('Use a short lowercase STAGE6_RUN label');
const mode = process.env.STAGE6_REFERENCE ?? 'unique';
if (!['unique', 'fixed', 'collision'].includes(mode)) throw new Error('Unknown STAGE6_REFERENCE');

export default defineConfig({
  testDir: './tests', fullyParallel: true, forbidOnly: true, workers: 2,
  retries: 0, timeout: 30_000, globalTimeout: 150_000,
  globalSetup: './setup.ts',
  outputDir: `../../test-results/stage6/${run}`,
  preserveOutput: 'failures-only',
  reporter: [['list'], ['json', { outputFile: `../../test-results/stage6-${run}.json` }],
    ['html', { open: 'never', outputFolder: `../../playwright-report/stage6-${run}` }]],
  use: { trace: 'retain-on-failure', screenshot: 'only-on-failure', video: 'off' },
  projects: [
    { name: 'ownership', testMatch: /ownership\.spec\.ts$/ },
    { name: 'retry-control', testMatch: /retry\.spec\.ts$/ },
    { name: 'chromium', testMatch: /(?:artifacts|diagnosis|booking)\.spec\.ts$/, use: { browserName: 'chromium', serviceWorkers: 'block' } },
  ],
});

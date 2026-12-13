import { defineConfig, devices } from '@playwright/test';
const label = process.env.VIEW_RUN ?? 'local';
if (!/^[a-z0-9-]{1,40}$/.test(label)) throw new Error('Invalid VIEW_RUN label');
export default defineConfig({
  testDir: './tests', workers: 1, retries: 0, forbidOnly: true,
  timeout: 15_000, globalTimeout: 100_000, expect: { timeout: 2_500 },
  outputDir: `../../test-results/viewport/${label}`,
  reporter: [['list'], ['json', { outputFile: `../../test-results/viewport/${label}.json` }],
    ['html', { open: 'never', outputFolder: `../../playwright-report/viewport/${label}` }]],
  snapshotPathTemplate: '{testDir}/../baselines/{projectName}/{arg}{ext}',
  updateSnapshots: 'none',
  use: { browserName: 'chromium', serviceWorkers: 'block', trace: 'retain-on-failure', video: 'off' },
  projects: [
    { name: 'desktop-chromium', testIgnore: '31-*', use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 } } },
    { name: 'mobile-chromium', testIgnore: '31-*', use: { ...devices['Pixel 5'] } },
    { name: 'review-chromium', testMatch: '31-*', use: { viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 } },
  ],
});

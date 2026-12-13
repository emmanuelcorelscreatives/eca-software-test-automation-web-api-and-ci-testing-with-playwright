import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tests', workers: 1, retries: 0, forbidOnly: true,
  timeout: 30_000, globalTimeout: 90_000,
  outputDir: '../../test-results/lesson23',
  reporter: [['list'], ['json', { outputFile: '../../test-results/lesson23-results.json' }]],
  projects: [{ name: 'chromium', use: { browserName: 'chromium', trace: 'retain-on-failure' } }],
});

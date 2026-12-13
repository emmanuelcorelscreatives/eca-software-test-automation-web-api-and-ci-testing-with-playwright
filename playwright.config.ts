import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './lab/tests',
  forbidOnly: true,
  retries: 0,
  updateSnapshots: 'none',
  workers: 2,
  fullyParallel: true,
  timeout: 30_000,
  globalTimeout: 120_000,
  expect: { timeout: 5_000 },
  outputDir: 'test-results/artifacts',
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['junit', { outputFile: 'test-results/junit.xml' }],
  ],
  use: { trace: 'retain-on-failure' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});

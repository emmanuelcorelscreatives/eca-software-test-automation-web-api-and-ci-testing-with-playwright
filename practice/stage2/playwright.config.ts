import { defineConfig } from '@playwright/test';
const label = process.env.STAGE2_RUN ?? 'local';
if (!/^[a-z0-9-]{1,40}$/.test(label)) throw new Error('Use a short STAGE2_RUN label');
export default defineConfig({
  testDir:'./tests', workers:1, retries:0, forbidOnly:true, timeout:30_000, globalTimeout:120_000,
  outputDir:`../../test-results/stage2/${label}`,
  reporter:[['list'],['json',{outputFile:`../../test-results/stage2-${label}.json`}]],
  use:{browserName:'chromium',trace:'off',screenshot:'off',video:'off',serviceWorkers:'block'},
});

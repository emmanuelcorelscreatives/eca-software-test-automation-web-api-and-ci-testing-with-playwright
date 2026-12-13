import { defineConfig } from '@playwright/test';
import { join } from 'node:path';
const dir = process.env.OFFLINE_RUN;
if (!dir) throw Error('Use run.mjs to create an exclusive local run directory');
export default defineConfig({
  testDir:'./tests', testMatch: process.env.OFFLINE_MODE === 'build' ? 'booking.spec.ts' : 'checkout.spec.ts',
  workers:1, retries:0, forbidOnly:true, timeout:15_000, globalTimeout:70_000, expect:{timeout:2_500},
  outputDir:join(dir,'browser-results'),
  reporter:[['list'],['json',{outputFile:join(dir,'reporting-results.json')}],
    ['html',{open:'never',outputFolder:join(dir,'playwright-report')}]],
  use:{browserName:'chromium',serviceWorkers:'block',trace:'retain-on-failure',screenshot:'only-on-failure',video:'off'},
});

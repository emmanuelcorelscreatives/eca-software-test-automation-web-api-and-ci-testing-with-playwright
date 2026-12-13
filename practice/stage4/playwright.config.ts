import { defineConfig } from '@playwright/test';
export default defineConfig({
  forbidOnly:true, retries:0, workers:1, timeout:30_000, globalTimeout:120_000,
  outputDir:'../../test-results/stage4',
  reporter:[['list'],['json',{outputFile:'../../test-results/stage4-results.json'}]],
  use:{browserName:'chromium',trace:'retain-on-failure'},
  projects:[{name:'stage4',testDir:'./tests'},{name:'lesson23',testDir:'../lesson23/tests'}],
});

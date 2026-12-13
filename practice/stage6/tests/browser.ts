import { test as base } from '@playwright/test';

export const test = base.extend({
  baseURL: async ({}, use) => {
    const origin = process.env.STAGE6_ORIGIN;
    if (!origin || !/^http:\/\/127\.0\.0\.1:\d+$/.test(origin)) throw new Error('Missing run-owned loopback fixture');
    await use(origin);
  },
  context: async ({ context, baseURL }, use) => {
    await context.route('**/*', route => new URL(route.request().url()).origin === baseURL
      ? route.continue() : route.abort('blockedbyclient'));
    await use(context);
  },
});

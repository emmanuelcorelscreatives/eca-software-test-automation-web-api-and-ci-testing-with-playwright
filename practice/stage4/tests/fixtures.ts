import { test as base } from '@playwright/test';
import { startStage4 } from '../server.mjs';
export const mode = process.env.STAGE4_REVIEW ?? 'fixed';
if (!['starter','mock-fixed','fixed'].includes(mode)) throw new Error('STAGE4_REVIEW must be starter, mock-fixed or fixed');
export const test = base.extend<{ app: Awaited<ReturnType<typeof startStage4>> }>({
  app: async ({}, use) => { const app = await startStage4(mode); try { await use(app); } finally { await app.close(); } },
  baseURL: async ({ app }, use) => { await use(app.origin); },
  context: async ({ context, baseURL }, use) => {
    await context.route('**/*', route => new URL(route.request().url()).origin === baseURL ? route.continue() : route.abort('blockedbyclient'));
    await use(context);
  },
});
export { expect } from '@playwright/test';

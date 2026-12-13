import { test as base } from '@playwright/test';
import { startBookingApp } from '../app/booking.mjs';

export const test = base.extend({
  context: async ({ context, baseURL }, use) => {
    await context.route('**/*', route => {
      const url = new URL(route.request().url());
      if (url.origin === baseURL) return route.continue();
      return route.abort('blockedbyclient');
    });
    await use(context);
  },
  // A new app and empty store for each test, including repeats and shards.
  baseURL: async ({}, use) => {
    const mode = process.env.LAB_BOOKING_MODE ?? 'normal';
    if (mode !== 'normal' && mode !== 'stored-pending') {
      throw new Error('LAB_BOOKING_MODE must be normal or stored-pending');
    }
    const qualityScenario = process.env.LAB_QUALITY_SCENARIO ?? 'healthy';
    if (!['healthy', 'missing-label', 'missing-strike'].includes(qualityScenario)) {
      throw new Error('LAB_QUALITY_SCENARIO must be healthy, missing-label, or missing-strike');
    }
    const app = await startBookingApp({ storedStatus: mode === 'normal' ? 'confirmed' : 'pending', qualityScenario });
    try {
      await use(app.baseURL);
    } finally {
      await app.close();
    }
  },
});

export { expect } from '@playwright/test';

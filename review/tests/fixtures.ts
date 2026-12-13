import { test as base, expect } from '@playwright/test';
import { startBookingApp } from '../../lab/app/booking.mjs';
export { expect };
export const test = base.extend<{ target: string }>({
  target: async ({ context, browser }, use, info) => {
    const app = await startBookingApp({ storedStatus: process.env.CAPSTONE_SCENARIO === 'stored-defect' ? 'pending' : 'confirmed' });
    try {
      await context.route('**/*', route => new URL(route.request().url()).origin === app.baseURL ? route.continue() : route.abort());
      await info.attach('chromium', {body:browser.version(),contentType:'text/plain'});
      await use(app.baseURL);
    } finally { await app.close(); }
  },
});

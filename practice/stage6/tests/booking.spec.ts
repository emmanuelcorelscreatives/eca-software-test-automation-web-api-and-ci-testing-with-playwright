import { expect } from '@playwright/test';
import { randomUUID } from 'node:crypto';
import { test } from './browser';

for (const status of ['Confirmed', 'Pending']) {
  test(status === 'Confirmed' ? 'reserves an available slot' : 'pending booking appears', async ({ request, page }, info) => {
    const mode = process.env.STAGE6_REFERENCE ?? 'unique';
    const reference = mode === 'unique' ? `booking-${randomUUID()}` : 'booking-demo';
    const started = Date.now();
    let created = false;
    try {
      const response = await request.post('/api/bookings', { data: { reference, status }, timeout: 5000 });
      created = response.status() === 201;
      await info.attach('create-response', { contentType: 'application/json',
        body: JSON.stringify({ code: response.status(), payload: await response.json(), reference }) });
      expect(response.status(), 'create own booking').toBe(201);
      expect(await response.json()).toEqual({ reference, status });
      if (mode === 'collision') {
        // Run only the two-test, two-worker exercise in this mode.
        const gate = await request.get('/lab/duplicate-observed', { timeout: 14000 });
        expect(gate.status(), 'duplicate reached held record; otherwise overlap was not demonstrated').toBe(200);
      }
      const document = await page.goto(`/bookings/${reference}`);
      expect(document?.status()).toBe(200);
      await expect(page.getByRole('heading', { name: status, exact: true })).toBeVisible();
      await expect(page.getByText(reference, { exact: true })).toBeVisible();
    } finally {
      try {
        if (created) {
          expect((await request.delete(`/api/bookings/${reference}`, { timeout: 5000 })).status()).toBe(204);
          expect((await request.get(`/bookings/${reference}`, { timeout: 5000 })).status()).toBe(404);
        }
      } finally {
        const observation = { reference, started, ended: Date.now(), worker: info.workerIndex, retry: info.retry, created };
        await info.attach('attempt-window', { contentType: 'application/json', body: JSON.stringify(observation) });
      }
    }
  });
}

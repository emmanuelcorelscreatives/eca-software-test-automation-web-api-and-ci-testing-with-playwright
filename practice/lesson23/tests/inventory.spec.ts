import { readFileSync } from 'node:fs';
import { test as base, expect } from '@playwright/test';
import { startReference } from '../reference.mjs';
import { compare, checkShape } from '../contract';

const files = { healthy: 'inventory-book-42.json', 'missing-price': 'missing-price.json', 'wrong-state': 'wrong-state.json' };
const mode = process.env.L23_SCENARIO ?? 'healthy';
if (!Object.hasOwn(files, mode)) throw new Error('L23_SCENARIO must be healthy, missing-price or wrong-state');
// One file loader for the compatibility check AND actual browser route fulfillment.
const filename = files[mode as keyof typeof files];
const readMock = () => JSON.parse(readFileSync(new URL(`../mocks/${filename}`, import.meta.url), 'utf8'));
const test = base.extend({
  baseURL: async ({}, use) => {
    const app = await startReference();
    try { await use(app.origin); } finally { await app.close(); }
  },
});

test('selected mock is compatible with the real local response', async ({ request }, info) => {
  const response = await request.get('/api/inventory/BOOK-42');
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/json');
  const reference = await response.json();
  const mock = readMock();
  await info.attach('boundary-evidence', { body: JSON.stringify({ filename, reference, mock }, null, 2), contentType: 'application/json' });
  compare(reference, mock);
});

test('browser consumes that same selected mock', async ({ page, baseURL }) => {
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin !== baseURL) return route.abort('blockedbyclient');
    if (url.pathname === '/api/inventory/BOOK-42') return route.fulfill({ status: 200, json: readMock() });
    return route.continue();
  });
  await page.goto('/');
  await page.getByRole('button', { name: 'Check stock' }).click();
  // A purposefully weak purchase-state assertion: compatibility must guard the mock too.
  const mock = readMock();
  await expect(page.getByRole('status')).toHaveText(mock.availability === 'available'
    ? `Available: ${mock.unitPriceCents} ${mock.currency} cents` : 'Unavailable');
});

test('checker accepts unused extra fields but rejects price and quantity drift', () => {
  const good = JSON.parse(readFileSync(new URL('../mocks/inventory-book-42.json', import.meta.url), 'utf8'));
  expect(() => compare({ ...good, warehouseCode: 'EAST' }, good)).not.toThrow();
  expect(() => compare(good, { ...good, unitPriceCents: 13000 })).toThrow(/price shown changed/);
  expect(() => checkShape({ ...good, availableQuantity: 1.5 }, 'mock')).toThrow(/quantity integer/);
  expect(() => checkShape({ ...good, availableQuantity: 0 }, 'mock')).toThrow(/quantity agrees/);
  expect(() => checkShape({ ...good, unitPriceCents: 0 }, 'reference')).toThrow(/price positive/);
});

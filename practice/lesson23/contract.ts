import { expect } from '@playwright/test';

export function checkShape(value: unknown, side: string) {
  expect(value !== null && typeof value === 'object' && !Array.isArray(value), `${side}: object`).toBe(true);
  const body = value as Record<string, unknown>;
  expect(body.sku, `${side}: sku`).toBe('BOOK-42');
  expect(['available', 'unavailable'], `${side}: availability enum`).toContain(body.availability);
  expect(Number.isInteger(body.availableQuantity), `${side}: quantity integer`).toBe(true);
  expect(body.availableQuantity as number, `${side}: quantity nonnegative`).toBeGreaterThanOrEqual(0);
  expect(Number.isInteger(body.unitPriceCents), `${side}: price integer`).toBe(true);
  expect(body.unitPriceCents as number, `${side}: price positive`).toBeGreaterThan(0);
  expect(body.currency, `${side}: currency`).toBe('USD');
  expect(body.availability === 'available', `${side}: quantity agrees with availability`)
    .toBe((body.availableQuantity as number) > 0);
  return body;
}

export function compare(reference: unknown, mock: unknown) {
  const real = checkShape(reference, 'reference');
  const simulated = checkShape(mock, 'mock');
  expect(simulated.availability, 'purchase state changed').toBe(real.availability);
  expect(simulated.unitPriceCents, 'price shown changed').toBe(real.unitPriceCents);
}

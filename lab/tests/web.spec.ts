import { test, expect } from './fixtures';

test('browser confirmation agrees with the stored business outcome', async ({ page, request }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Book a time' })).toBeVisible();
  await page.getByLabel('Customer name').fill('Browser guest');
  await page.getByLabel('Time slot').selectOption('afternoon');
  await page.getByRole('button', { name: 'Reserve' }).click();
  await expect(page.getByRole('status')).toHaveText('Booking confirmed');
  const reference = page.getByTestId('booking-reference');
  await expect(reference).toHaveText(/^[a-f0-9-]{36}$/);
  const id = (await reference.textContent())!.trim();
  const stored = await request.get(`/api/bookings/${id}`);
  expect(stored.status()).toBe(200);
  expect(await stored.json()).toEqual({ id, customerName: 'Browser guest', slot: 'afternoon', status: 'confirmed' });
});

test('controlled service failure gives feedback then allows recovery', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Customer name').fill('Recovery guest');
  await page.route('**/api/bookings', route => route.fulfill({ status: 503, json: { code: 'UNAVAILABLE' } }));
  await page.getByRole('button', { name: 'Reserve' }).click();
  await expect(page.getByRole('status')).toHaveText('Reservation unavailable');
  await expect(page.getByTestId('booking-reference')).toBeHidden();
  await expect(page.getByRole('button', { name: 'Reserve' })).toBeEnabled();
  await page.unroute('**/api/bookings');
  await page.getByRole('button', { name: 'Reserve' }).click();
  await expect(page.getByRole('status')).toHaveText('Booking confirmed');
});

test('duplicate failure clears a previous confirmation', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Customer name').fill('Same guest');
  await page.getByRole('button', { name: 'Reserve' }).click();
  await expect(page.getByRole('status')).toHaveText('Booking confirmed');
  await page.getByRole('button', { name: 'Reserve' }).click();
  await expect(page.getByRole('status')).toHaveText('Reservation unavailable');
  await expect(page.getByTestId('booking-reference')).toBeHidden();
});

test('keyboard can complete the form without a pointer', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByLabel('Customer name')).toBeFocused();
  await page.keyboard.type('Keyboard guest');
  await page.keyboard.press('Tab');
  await expect(page.getByLabel('Time slot')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'Reserve' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('status')).toHaveText('Booking confirmed');
});

test('narrow viewport keeps the form inside the page', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Reserve' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

import { test, expect, screenshot } from '../fixtures';

test('L30 keyboard confirmation and reviewed panel', async ({ load, page }) => {
  await load('booking-review');
  await expect(page.getByRole('heading', { name: 'Booking review' })).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('textbox', { name: 'Guest name' })).toBeFocused();
  await page.keyboard.type('Avery Lee');
  await page.keyboard.press('Tab');
  const terms = page.getByRole('checkbox', { name: 'I agree to the booking terms' });
  await expect(terms).toBeFocused();
  await page.keyboard.press('Space');
  await expect(terms).toBeChecked();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'Confirm booking' })).toBeFocused();
  await page.keyboard.press('Enter');
  const status = page.getByRole('status');
  await expect(status).toHaveText('Booking confirmed for Avery Lee.');
  await expect(status).toBeFocused();
  await expect(page.locator('form')).toBeHidden();
  await expect(page.locator('main')).toHaveScreenshot('booking-confirmed.png', screenshot);
});

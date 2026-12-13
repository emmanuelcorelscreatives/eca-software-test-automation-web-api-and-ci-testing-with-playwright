import { test, expect } from '../fixtures';

test('L29 responsive summary and shared confirmation', async ({ load, page }, info) => {
  await load('checkout');
  await expect(page.getByRole('heading', { name: 'Complete booking' })).toBeVisible();
  const desktop = page.getByTestId('desktop-summary');
  const mobile = page.getByTestId('mobile-summary');
  if (info.project.name === 'desktop-chromium') {
    await expect(desktop).toBeVisible();
    await expect(mobile).toBeHidden();
    await expect(desktop.getByText('City tour · $40')).toBeVisible();
  } else if (info.project.name === 'mobile-chromium') {
    await expect(desktop).toBeHidden();
    await expect(mobile).toBeVisible();
    const price = mobile.getByText('City tour · $40');
    await expect(price).toBeHidden();
    await mobile.getByText('Order summary').click();
    await expect(price).toBeVisible();
  } else throw new Error(`No layout expectation for ${info.project.name}`);
  await page.getByLabel('Guest name').fill('Alex Rivera');
  await page.getByRole('button', { name: 'Confirm booking' }).click();
  await expect(page.getByRole('status')).toHaveText('Booking confirmed');
});

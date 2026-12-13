import { test, expect } from '../fixtures';

test('L42 checkout page loads', async ({ page, origin }) => {
  await page.goto(origin);
  await expect(page.getByRole('heading', { name:'Checkout', exact:true })).toBeVisible();
  await expect(page.getByRole('button', { name:'Place order' })).toBeVisible();
});

test('L42 checkout confirms an order', async ({ page, origin }, info) => {
  await page.goto(origin);
  const [response] = await Promise.all([
    page.waitForResponse(r => r.url() === `${origin}/api/checkout` && r.request().method() === 'POST', {timeout:3000}),
    page.getByRole('button', { name:'Place order' }).click(),
  ]);
  expect(response.status()).toBe(200);
  await info.attach('synthetic checkout response', {body:await response.text(),contentType:'application/json'});
  await expect(page.locator('#result')).toHaveText('Order confirmed');
});

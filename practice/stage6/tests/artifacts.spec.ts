import { expect } from '@playwright/test';
import { test } from './browser';

test('checkout shows confirmation', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('console', message => {
    if (message.type() === 'error' &&
        message.text() === 'Payment request failed') {
      errors.push('Payment request failed');
    }
  });

  await page.setContent(`
    <main>
      <h1>Checkout</h1>
      <button onclick="console.error('Payment request failed'); document.getElementById('status').textContent = 'Payment unavailable'">Place order</button>
      <p id="status" role="status">Ready to order</p>
    </main>
  `);

  try {
    await test.step('Submit the order', async () => {
      await page.getByRole('button', { name: 'Place order' }).click();
    });
    await test.step('Check the confirmation', async () => {
      await expect(page.getByRole('status')).toHaveText(
        'Order confirmed', { timeout: 1500 }
      );
    });
  } catch (error) {
    await testInfo.attach('browser-errors', {
      body: errors.join('\n') || 'No allowlisted browser errors',
      contentType: 'text/plain',
    });
    throw error;
  }
});

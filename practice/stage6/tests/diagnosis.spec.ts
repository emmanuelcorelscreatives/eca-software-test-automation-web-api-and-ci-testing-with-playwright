import { expect } from '@playwright/test';
import { test } from './browser';

// Acceptance rule: With a seat available, selecting Reserve must
// immediately show Confirmed.
test('available seat confirms reservation', async ({ page }) => {
  if (![undefined, 'repaired'].includes(process.env.STAGE6_DIAGNOSIS)) throw new Error('Unknown diagnosis variant');
  await page.setContent(`
    <main>
      <h1>Reserve a seat</h1>
      <p>Available seats: 3</p>
      <button type="button" id="reserve">Reserve</button>
      <p role="status">Not booked</p>
    </main>
    <script>
      document.querySelector('#reserve').addEventListener('click', () => {
        document.querySelector('[role="status"]').textContent = '${process.env.STAGE6_DIAGNOSIS === 'repaired' ? 'Confirmed' : 'Pending'}';
      });
    </script>
  `);

  await expect(page.getByRole('button', { name: 'Reserve' })).toBeEnabled();
  await page.getByRole('button', { name: 'Reserve' }).click();
  await expect(page.getByRole('status')).toHaveText('Confirmed');
});

import { test, expect } from './fixtures';

test('booking closes at the UTC cutoff', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2027-06-15T11:59:00Z'));

  await page.setContent(`
    <button type="button">Check availability</button>
    <p role="status"></p>
    <script>
      document.querySelector('button').addEventListener('click', () => {
        const open = Date.now() < Date.parse('2027-06-15T12:00:00Z');
        document.querySelector('[role="status"]').textContent =
          open ? 'Booking available' : 'Booking closed';
      });
    </script>
  `);

  await page.getByRole('button', { name: 'Check availability' }).click();
  await expect(page.getByRole('status')).toHaveText('Booking available');

  await page.clock.setFixedTime(new Date('2027-06-15T12:00:00Z'));
  await page.getByRole('button', { name: 'Check availability' }).click();
  await expect(page.getByRole('status')).toHaveText('Booking closed');

  await page.clock.setFixedTime(new Date('2027-06-15T12:01:00Z'));
  await page.getByRole('button', { name: 'Check availability' }).click();
  await expect(page.getByRole('status')).toHaveText('Booking closed');
});

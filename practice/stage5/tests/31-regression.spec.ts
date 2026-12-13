import { test, expect, screenshot } from '../fixtures';

const defect = process.env.REVIEW_DEFECT ?? 'none';
if (!['none', 'focus', 'layout'].includes(defect)) throw new Error('Unknown REVIEW_DEFECT');
function edit(html: string) {
  const changes = {
    focus: ['<button type="button"', '<button tabindex="-1" type="button"'],
    layout: ['margin-top:16px', 'margin-top:72px'],
  } as const;
  if (defect === 'none') return html;
  const [from, to] = changes[defect as keyof typeof changes];
  if (html.split(from).length !== 2) throw new Error('Defect target must occur exactly once');
  return html.replace(from, to);
}

test('L31 starter: visible confirmation button', async ({ load, page }) => {
  await load('review', edit);
  await expect(page.getByRole('button', { name: 'Confirm booking' })).toBeVisible();
});

test('L31 solution: keyboard booking confirmation', async ({ load, page }) => {
  await load('review', edit);
  const confirm = page.getByRole('button', { name: 'Confirm booking' });
  await page.keyboard.press('Tab');
  await expect(confirm).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('status')).toHaveText('Booking confirmed');
});

test('L31 layout: reviewed card', async ({ load, page }) => {
  await load('review', edit);
  await expect(page.locator('main')).toHaveScreenshot('review-card.png', screenshot);
});

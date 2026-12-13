import { test, expect } from './fixtures';

test.use({ viewport: { width: 800, height: 600 }, deviceScaleFactor: 1,
  locale: 'en-US', timezoneId: 'UTC', colorScheme: 'light', reducedMotion: 'reduce' });

test('L28 completed task retains its reviewed appearance', async ({ page, browser }, info) => {
  await page.goto('/lesson28');
  const input = page.getByRole('textbox', { name: 'New task' });
  await input.fill('Review order');
  await input.press('Enter');
  const row = page.getByRole('listitem').filter({ hasText: 'Review order' });
  await expect(row).toHaveCount(1);
  await row.getByRole('checkbox', { name: 'Complete Review order' }).check();
  await expect(row.getByRole('checkbox')).toBeChecked();
  await expect(row).toHaveClass(/completed/);
  await expect(row.locator('.state')).toHaveText('Completed');
  await page.evaluate(() => document.fonts.ready);
  await info.attach('render-environment', { body: JSON.stringify({ browser: browser.version(),
    platform: process.platform, arch: process.arch, viewport: page.viewportSize(), scale: 1,
    font: 'DejaVu Sans', locale: 'en-US', timezone: 'UTC', colorScheme: 'light' }, null, 2), contentType: 'application/json' });
  await expect(page.locator('.todoapp')).toHaveScreenshot('completed-item.png', {
    animations: 'disabled', caret: 'hide', maxDiffPixels: 0, threshold: 0,
  });
});

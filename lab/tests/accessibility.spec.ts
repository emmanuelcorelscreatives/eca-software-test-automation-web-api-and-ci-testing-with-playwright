import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { test, expect } from './fixtures';

const engine = fileURLToPath(new URL('../vendor/axe.min.js', import.meta.url));

test('L26 receipt form has no automated violations in the scoped state', async ({ page, browser }, info) => {
  await page.goto('/lesson26');
  await expect(page.locator('#checkout-review')).toBeVisible();
  // Do not use getByLabel before scanning: that would hide the actual axe finding.
  await page.locator('#receipt-email').fill('learner@example.test');
  expect(createHash('sha256').update(readFileSync(engine)).digest('hex'))
    .toBe('c24f097bd2f451d4f933e8bc7d8d539f8672a2ebcb5cc9f9f3eec8ca9470a0c1');
  await page.addScriptTag({ path: engine });
  const scan = await page.evaluate(async () => {
    const axe = (window as any).axe;
    return await axe.run(document.querySelector('#checkout-review'));
  });
  const scanPath = info.outputPath('axe.json');
  writeFileSync(scanPath, JSON.stringify(scan, null, 2));
  await info.attach('receipt-form-axe', { path: scanPath, contentType: 'application/json' });
  await info.attach('coverage', {
    body: JSON.stringify({ browser: browser.version(), scope: '#checkout-review', engine: scan.testEngine,
      counts: Object.fromEntries(['violations', 'incomplete', 'passes', 'inapplicable'].map(k => [k, scan[k].length])) }, null, 2),
    contentType: 'application/json',
  });
  expect(scan.testEngine.version).toBe('4.13.0');
  expect(scan.violations).toEqual([]);
  await expect(page.getByRole('textbox', { name: 'Email for receipt', exact: true })).toHaveValue('learner@example.test');
  // Separate browser-native keyboard behavior check, not an axe or screen-reader claim.
  await page.getByLabel('Email for receipt').focus();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'Place order' })).toBeFocused();
});

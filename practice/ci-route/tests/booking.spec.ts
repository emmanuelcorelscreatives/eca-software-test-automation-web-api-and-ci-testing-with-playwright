import { test, expect } from '../fixtures';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

test('L38 serves the identified built page and confirms booking', async ({ page, origin }) => {
  const response = await page.goto(origin);
  expect(response?.status()).toBe(200);
  const hash = createHash('sha256').update(await response!.body()).digest('hex');
  const metadata = JSON.parse(readFileSync(resolve(process.env.OFFLINE_RUN!, 'build.json'), 'utf8'));
  expect(hash).toBe(metadata.buildSha256);
  await expect(page.getByRole('status')).toHaveText('Not booked');
  await page.getByRole('button', { name:'Confirm booking' }).click();
  await expect(page.getByRole('status')).toHaveText('Booking confirmed');
});

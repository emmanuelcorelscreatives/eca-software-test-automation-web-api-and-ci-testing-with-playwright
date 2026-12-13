import { readFileSync } from 'node:fs';
import { test, expect, mode } from './fixtures';
const mock = JSON.parse(readFileSync(new URL(`../mocks/review-${mode==='starter'?'stale':'fixed'}.json`,import.meta.url),'utf8'));

test('L25 mock matches unmocked inventory for both attempts', async ({request}, info) => {
  for (const [attempt,key] of [[1,'unavailable'],[2,'available']] as const) {
    const r = await request.get(`/api/inventory?attempt=${attempt}`);
    expect(r.status()).toBe(200);
    const actual = await r.json();
    await info.attach(`attempt${attempt}`,{body:JSON.stringify({actual,mock:mock[key]}),contentType:'application/json'});
    expect(mock[key]).toEqual(actual);
  }
});

test('L25 unavailable offers recovery and retry succeeds', async ({page}) => {
  await page.route('**/api/inventory?*', route => {
    const n = new URL(route.request().url()).searchParams.get('attempt');
    if (!['1','2'].includes(n!)) throw new Error('Unexpected inventory attempt');
    return route.fulfill({json:n==='1'?mock.unavailable:mock.available});
  });
  await page.goto('/review'); await page.getByRole('button',{name:'Check availability'}).click();
  await expect(page.getByRole('status')).toHaveText('This item is unavailable.');
  await expect(page.getByRole('status')).not.toHaveText('Ready to reserve');
  await page.getByRole('button',{name:'Try again'}).click();
  await expect(page.getByRole('status')).toHaveText('Ready to reserve');
  await expect(page.getByRole('button',{name:'Try again'})).toBeHidden();
});

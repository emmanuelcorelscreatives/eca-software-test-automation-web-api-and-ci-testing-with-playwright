import { test, expect } from './fixtures';

test('L20 intercepts one fruit dependency but keeps document live', async ({page,baseURL}) => {
  const captured:string[] = [];
  await page.route('**/api/fruits', route => { captured.push(route.request().url()); return route.fulfill({json:[{name:'Strawberry',id:21}]}); });
  const doc = await page.goto('/fruits');
  expect(doc!.status()).toBe(200);
  await expect(page.getByRole('listitem')).toHaveText(['Strawberry']);
  expect(captured).toEqual([`${baseURL}/api/fruits`]);
});

test('L21 slow response exposes progress until released', async ({page}) => {
  let release!: () => void;
  const gate = new Promise<void>(resolve => { release = resolve; });
  await page.route('**/api/stock', async route => { await gate; await route.fulfill({json:{available:true}}); });
  try {
    await page.goto('/stock'); await page.getByRole('button').click();
    await expect(page.getByRole('status')).toHaveText('Checking inventory…');
  } finally { release(); }
  await expect(page.getByRole('status')).toHaveText('In stock');
});

for (const kind of ['malformed','connectionfailed'] as const) {
  test(`L21 ${kind} clears progress and recovers`, async ({page}) => {
    await page.route('**/api/stock', route => kind === 'malformed'
      ? route.fulfill({json:{available:'yes'}}) : route.abort('connectionfailed'));
    await page.goto('/stock'); await page.getByRole('button').click();
    await expect(page.getByRole('alert')).toHaveText('Inventory unavailable. Try again.');
    await expect(page.getByRole('status')).toBeEmpty();
    await page.unroute('**/api/stock'); await page.getByRole('button').click();
    await expect(page.getByRole('status')).toHaveText('In stock');
    await expect(page.getByRole('alert')).toBeHidden();
  });
}

test('L24 sampled503 occurs once then retry reaches real local endpoint', async ({page,request,app},info) => {
  const sample = await request.post('/api/payments',{data:{paymentMethod:'unavailable'}});
  expect(sample.status()).toBe(503);
  const body = await sample.json();
  expect(body).toEqual({code:'PAYMENT_UNAVAILABLE',message:'Payment is temporarily unavailable'});
  await info.attach('sample503',{body:JSON.stringify(body),contentType:'application/json'});
  let once = false;
  await page.route('**/api/payments', route => {
    if (once) return route.fallback();
    once = true; return route.fulfill({status:503,json:body});
  });
  await page.goto('/payment'); await page.getByRole('button',{name:'Pay now'}).click();
  await expect(page.getByRole('status')).toHaveText('Payment is temporarily unavailable. Try again.');
  expect(app.counters.paymentCalls).toBe(1); // only the direct sample, not intercepted click
  const retry = page.waitForResponse(r => r.url().endsWith('/api/payments') && r.status()===200);
  await page.getByRole('button',{name:'Try again'}).click();
  expect(await (await retry).json()).toEqual({status:'confirmed',orderId:'ord_demo_001'});
  await expect(page.getByRole('button',{name:'Paid'})).toBeDisabled();
  await expect(page.getByRole('status')).toHaveText('Payment confirmed for order ord_demo_001');
  expect(app.counters.paymentCalls).toBe(2);
});

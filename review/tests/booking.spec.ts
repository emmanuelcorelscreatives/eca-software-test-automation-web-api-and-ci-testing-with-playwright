import { test, expect } from './fixtures';
import { randomUUID } from 'node:crypto';
import type { Page, APIRequestContext, TestInfo } from '@playwright/test';

test.use({trace:'retain-on-failure'});
async function verifySaved(page:Page, request:APIRequestContext, target:string, name:string, slot:string, info:TestInfo) {
  const message = page.getByRole('status');
  await expect(message).toHaveText('Booking confirmed');
  const reference = page.getByTestId('booking-reference');
  await expect(reference).toHaveText(/^[a-f0-9-]{36}$/);
  const id = (await reference.textContent())!.trim();
  const response = await request.get(`${target}/api/bookings/${id}`, {maxRedirects:0});
  expect(response.status()).toBe(200);
  const saved = await response.json();
  await info.attach('booking-observation',{contentType:'application/json',body:JSON.stringify({visible:await message.textContent(), expectedStatus:'confirmed',saved})});
  expect(saved).toEqual({id,customerName:name,slot,status:'confirmed'});
}

test('primary: keyboard booking confirmation agrees with saved state', async ({page,request,target}, info) => {
  const name = `Capstone guest ${randomUUID()}`;
  await page.goto(target);
  await expect(page.getByRole('heading',{name:'Book a time'})).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(page.getByLabel('Customer name')).toBeFocused();
  await page.keyboard.insertText(name);
  await page.keyboard.press('Tab');
  await expect(page.getByLabel('Time slot')).toBeFocused();
  await expect(page.getByLabel('Time slot')).toHaveValue('morning');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button',{name:'Reserve'})).toBeFocused();
  await page.keyboard.press('Enter');
  await verifySaved(page,request,target,name,'morning',info);
});

test('unavailable: synthetic booking service recovers with the same input', async ({page,request,target}, info) => {
  const exact = `${target}/api/bookings`;
  const name = 'Capstone recovery guest';
  let mocked = 0;
  await page.goto(target);
  await page.getByLabel('Customer name').fill(name);
  await page.getByLabel('Time slot').selectOption('afternoon');
  const reserve = page.getByRole('button',{name:'Reserve'});
  await page.route(exact, route => {
    if (route.request().method() !== 'POST') return route.fallback();
    mocked++;
    return route.fulfill({status:503,json:{code:'UNAVAILABLE'}});
  });
  await reserve.click();
  await expect(page.getByRole('status')).toHaveText('Reservation unavailable');
  await expect(page.getByTestId('booking-reference')).toBeHidden();
  await expect(reserve).toBeEnabled();
  expect(mocked).toBe(1);
  await page.unroute(exact);
  const pendingResponse = page.waitForResponse(r => r.url() === exact && r.request().method() === 'POST');
  await reserve.click();
  expect((await pendingResponse).status()).toBe(201);
  await verifySaved(page,request,target,name,'afternoon',info);
});

test('visual: booking form keeps its reviewed initial panel', async ({page,target}) => {
  await page.goto(target);
  await page.addStyleTag({content:`main { font: 16px 'DejaVu Sans', sans-serif; margin: 24px; padding: 24px; background:#f2f5f9; } input, select, button { font: inherit; }`});
  if (process.env.CAPSTONE_SCENARIO === 'visual-defect') await page.addStyleTag({content:'form { margin-top: 72px; }'});
  await expect(page.getByRole('button',{name:'Reserve'})).toBeVisible();
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  await expect(page.locator('main')).toHaveScreenshot('booking-panel.png',{animations:'disabled',caret:'hide',scale:'css',maxDiffPixels:0});
});

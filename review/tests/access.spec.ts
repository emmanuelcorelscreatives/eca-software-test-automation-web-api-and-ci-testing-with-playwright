import { test, expect } from '@playwright/test';
import { startLifecycleLab } from '../../practice/stage2/server.mjs';

test('access: verified practice roles satisfy the dashboard allow/deny contract', async ({browser},info) => {
  const app = await startLifecycleLab();
  const observations: {role:string; status:number}[] = [];
  try {
    for (const [role,status] of [['Admin',200],['Shopper',403]] as const) {
      const ctx = await browser.newContext({baseURL:app.origin,serviceWorkers:'block'});
      try {
        await ctx.route('**/*', r => new URL(r.request().url()).origin === app.origin ? r.continue() : r.abort());
        await ctx.addCookies([app.newSyntheticCookie(role)]);
        const page = await ctx.newPage();
        await page.goto('/account');
        await expect(page.getByTestId('account-role')).toHaveText(role);
        const response = await page.goto('/admin');
        expect(response?.status()).toBe(status);
        await expect(page.getByRole('heading')).toHaveText(role === 'Admin' ? 'Admin dashboard' : 'Access denied');
        observations.push({role,status});
      } finally { await ctx.close(); }
    }
    expect(app.remaining()).toBe(0);
    await info.attach('role-and-result-only',{contentType:'application/json',body:JSON.stringify(observations)});
  } finally { await app.close(); }
});

import { test,expect,session } from './fixtures';

test('L9 synthetic Admin and Shopper states stay distinct',async({browser,app})=>{
  const admin=await session(browser,app,'Admin');const shopper=await session(browser,app,'Shopper');
  try {
    const a=await admin.newPage();await a.goto('/account');await expect(a.getByTestId('account-role')).toHaveText('Admin');
    expect((await a.goto('/admin'))!.status()).toBe(200);await expect(a.getByRole('heading')).toHaveText('Admin dashboard');
    const s=await shopper.newPage();await s.goto('/account');await expect(s.getByTestId('account-role')).toHaveText('Shopper');
    expect((await s.goto('/admin'))!.status()).toBe(403);await expect(s.getByRole('heading')).toHaveText('Access denied');
  }finally{await admin.close();await shopper.close();}
});

test('L9 a fresh empty context has no synthetic session',async({page})=>{
  expect((await page.goto('/account'))!.status()).toBe(401);
  await expect(page.getByRole('heading')).toHaveText('Practice session required');
});

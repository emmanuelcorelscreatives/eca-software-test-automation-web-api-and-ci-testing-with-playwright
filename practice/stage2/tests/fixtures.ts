import { test as base, expect, type Browser, type BrowserContext, type Page } from '@playwright/test';
import { randomUUID } from 'node:crypto';
import { startLifecycleLab } from '../server.mjs';

type App=Awaited<ReturnType<typeof startLifecycleLab>>;
type Booking={page:Page;reference:string;id:string};
export async function session(browser:Browser, app:App, role:string) {
  const origin=app.origin;
  const setup=await browser.newContext({baseURL:origin});
  try {
    await setup.addCookies([app.newSyntheticCookie(role)]);
    const page=await setup.newPage();await restrict(setup,origin);await page.goto('/account');
    await expect(page.getByTestId('account-role')).toHaveText(role);
    // In-memory storageState only; no secret files in source/artifacts.
    const state=await setup.storageState();
    const context=await browser.newContext({baseURL:origin,storageState:state});
    await restrict(context,origin);return context;
  } finally {await setup.close();}
}
async function restrict(context:BrowserContext,origin:string) {
  await context.route('**/*',route=>new URL(route.request().url()).origin===origin?route.continue():route.abort('blockedbyclient'));
}
async function booking(browser:Browser,app:App,role:string,use:(value:Booking)=>Promise<void>) {
  const context=await session(browser,app,role);let id:string|undefined;
  try {
    const reference=`e2e-${role}-${randomUUID()}`;
    const response=await context.request.post('/api/bookings',{data:{reference,service:'standard'}});
    expect(response.status()).toBe(201);const body=await response.json();
    expect(typeof body.id).toBe('string');id=body.id;
    await use({page:await context.newPage(),reference,id:id!});
  } finally {
    try {if(id){expect((await context.request.delete(`/api/bookings/${id}`)).status()).toBe(204);
      expect((await context.request.get(`/api/bookings/${id}`)).status()).toBe(404);}}
    finally {await context.close();}
  }
}
export const test=base.extend<{app:App;memberBooking:Booking;agentBooking:Booking}>({
  app:async({},use,info)=>{
    const app=await startLifecycleLab();
    try{await use(app);}
    finally{
      try{
        await info.attach('lifecycle-teardown',{contentType:'application/json',body:JSON.stringify({remaining:app.remaining(),deletions:app.audit})});
        expect(app.remaining(),'all owned records removed').toBe(0);
      }finally{await app.close();}
    }
  },
  baseURL:async({app},use)=>{await use(app.origin);},
  context:async({context,baseURL},use)=>{await restrict(context,baseURL!);await use(context);},
  memberBooking:async({browser,app},use)=>booking(browser,app,'member',use),
  agentBooking:async({browser,app},use)=>booking(browser,app,'agent',use),
});
export { expect };

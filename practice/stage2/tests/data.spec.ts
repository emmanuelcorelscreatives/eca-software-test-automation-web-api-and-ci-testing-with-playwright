import { randomUUID } from 'node:crypto';
import { test,expect } from './fixtures';

test('L10 opens returned reservation ID and rejects duplicate reference',async({request,page})=>{
  const reference=`pw-booking-${randomUUID()}`;
  const data={reference,guestName:'Ada Example',roomType:'standard',nights:2};let id;
  try{
    const response=await request.post('/api/reservations',{data});expect(response.status()).toBe(201);
    const created=await response.json();expect(created.reference).toBe(reference);expect(created.id).toMatch(/^[0-9a-f-]{36}$/);id=created.id;
    await page.goto(`/reservations/${encodeURIComponent(id)}`);await expect(page.getByRole('heading')).toHaveText('Ada Example');
    await expect(page.getByText(reference,{exact:true})).toBeVisible();
    expect((await request.post('/api/reservations',{data})).status()).toBe(409);
  }finally{if(id){expect((await request.delete(`/api/reservations/${id}`)).status()).toBe(204);expect((await request.get(`/api/reservations/${id}`)).status()).toBe(404);}}
});

test('L10 invalid nights is rejected before browser handoff',async({request})=>{
  expect((await request.post('/api/reservations',{data:{reference:`pw-booking-${randomUUID()}`,guestName:'Ada Example',roomType:'standard',nights:0}})).status()).toBe(400);
});

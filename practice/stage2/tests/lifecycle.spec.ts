import { test,expect } from './fixtures';
if(![undefined,'reverse'].includes(process.env.STAGE2_ORDER))throw new Error('Unknown STAGE2_ORDER');
test.describe.configure({mode:'default'});
const cases=['member','agent'];if(process.env.STAGE2_ORDER==='reverse')cases.reverse();
for(const role of cases){
  if(role==='member')test('member sees own booking',async({memberBooking})=>{
    await memberBooking.page.goto('/bookings');await expect(memberBooking.page.getByText(memberBooking.reference,{exact:true})).toBeVisible();
    if(process.env.STAGE2_FAIL_BODY==='1')throw new Error('Intentional journey failure for cleanup check');
  });
  else test('agent sees own booking',async({agentBooking})=>{
    await agentBooking.page.goto('/bookings');await expect(agentBooking.page.getByText(agentBooking.reference,{exact:true})).toBeVisible();
  });
}

test('L12 contexts see only their own prepared reference',async({memberBooking,agentBooking})=>{
  await memberBooking.page.goto('/bookings');await agentBooking.page.goto('/bookings');
  await expect(memberBooking.page.getByText(memberBooking.reference,{exact:true})).toBeVisible();
  await expect(agentBooking.page.getByText(agentBooking.reference,{exact:true})).toBeVisible();
  await expect(memberBooking.page.getByText(agentBooking.reference,{exact:true})).toHaveCount(0);
  await expect(agentBooking.page.getByText(memberBooking.reference,{exact:true})).toHaveCount(0);
});

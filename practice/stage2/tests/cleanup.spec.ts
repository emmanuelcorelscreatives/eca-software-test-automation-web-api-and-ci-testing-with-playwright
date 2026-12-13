import { randomUUID } from 'node:crypto';
import { test,expect } from './fixtures';
import { CleanupRegistry,TEST_OWNER } from './cleanup-registry';

test('L11 removes dependent note before booking and accepts already absent',async({request,app},info)=>{
  const registry=new CleanupRegistry();const runId=`pw-${randomUUID()}`;let bookingId:string|undefined;let noteId:string|undefined;
  try{
    const b=await request.post('/api/test-support/bookings',{data:{owner:TEST_OWNER,runId,travelerName:'Synthetic traveler'}});expect(b.status()).toBe(201);
    bookingId=(await b.json()).id;registry.register({kind:'booking',id:bookingId!,owner:TEST_OWNER,runId});
    const n=await request.post(`/api/test-support/bookings/${bookingId}/notes`,{data:{owner:TEST_OWNER,runId,text:'Synthetic note'}});expect(n.status()).toBe(201);
    noteId=(await n.json()).id;registry.register({kind:'booking-note',id:noteId!,owner:TEST_OWNER,runId});
  }finally{await registry.cleanup(request,info);}
  expect(app.audit.map((x:any)=>x.kind)).toEqual(['booking-note','booking']);
  expect((await request.get(`/api/test-support/bookings/${bookingId}`)).status()).toBe(404);
  await registry.cleanup(request,info); // documented404 is already absent
});

test('L11 partial setup still removes registered parent',async({request},info)=>{
  const registry=new CleanupRegistry();const runId=`pw-${randomUUID()}`;
  const b=await request.post('/api/test-support/bookings',{data:{owner:TEST_OWNER,runId}});expect(b.status()).toBe(201);
  const id=(await b.json()).id;registry.register({kind:'booking',id,owner:TEST_OWNER,runId});
  try{expect((await request.post(`/api/test-support/bookings/${id}/notes`,{data:{owner:'wrong-synthetic-owner',runId}})).status()).toBe(400);}
  finally{await registry.cleanup(request,info);}
  expect((await request.get(`/api/test-support/bookings/${id}`)).status()).toBe(404);
});

test('L11 refuses wrong run ownership but continues safe cleanup',async({request},info)=>{
  const runId=`pw-${randomUUID()}`;const otherRun=`pw-${randomUUID()}`;const registry=new CleanupRegistry();
  const create=async(runId:string)=>{const r=await request.post('/api/test-support/bookings',{data:{owner:TEST_OWNER,runId}});expect(r.status()).toBe(201);return(await r.json()).id;};
  const safeId=await create(runId);const protectedId=await create(otherRun);
  registry.register({kind:'booking',id:safeId,owner:TEST_OWNER,runId});
  registry.register({kind:'booking',id:protectedId,owner:TEST_OWNER,runId});
  try{
    await expect(registry.cleanup(request,info)).rejects.toThrow('Cleanup failed for 1 owned record(s).');
    expect((await request.get(`/api/test-support/bookings/${safeId}`)).status()).toBe(404);
    expect((await request.get(`/api/test-support/bookings/${protectedId}`)).status()).toBe(200);
  }finally{
    const ownerRegistry=new CleanupRegistry();ownerRegistry.register({kind:'booking',id:protectedId,owner:TEST_OWNER,runId:otherRun});
    await ownerRegistry.cleanup(request,info);
  }
});

test('L11 records deletion failure without skipping other exact records',async({request},info)=>{
  const runId=`pw-${randomUUID()}`;const registry=new CleanupRegistry();const ids:string[]=[];
  for(let n=0;n<2;n++){
    const r=await request.post('/api/test-support/bookings',{data:{owner:TEST_OWNER,runId}});expect(r.status()).toBe(201);
    const id=(await r.json()).id;ids.push(id);registry.register({kind:'booking',id,owner:TEST_OWNER,runId});
  }
  // Local adapter simulates one supported delete returning503; no service failure is induced.
  const adapter={get:request.get.bind(request),delete:async(path:string)=>path.endsWith(ids[1])?{status:()=>503}:request.delete(path)};
  try{
    await expect(registry.cleanup(adapter as any,info)).rejects.toThrow('Cleanup failed for 1 owned record(s).');
    expect((await request.get(`/api/test-support/bookings/${ids[0]}`)).status()).toBe(404);
    expect((await request.get(`/api/test-support/bookings/${ids[1]}`)).status()).toBe(200);
  }finally{await registry.cleanup(request,info);}
});

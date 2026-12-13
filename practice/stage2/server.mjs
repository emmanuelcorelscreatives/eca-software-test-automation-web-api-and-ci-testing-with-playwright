import { createServer } from 'node:http';
import { randomUUID } from 'node:crypto';
import { once } from 'node:events';

// Disposable teaching identities, not a password/authentication implementation.
export async function startLifecycleLab() {
  const sessions = new Map();
  const records = new Map();
  const audit = [];
  const roles = ['Admin', 'Shopper', 'member', 'agent'];
  const html = (res, status, body) => {
    res.writeHead(status, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' });
    res.end(`<!doctype html><html lang="en"><title>Local lifecycle</title><main>${body}</main></html>`);
  };
  const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const server = createServer(async (req, res) => {
    const url = new URL(req.url, 'http://127.0.0.1');
    const json = (status, body) => { res.writeHead(status, { 'content-type': 'application/json' }); res.end(body === undefined ? undefined : JSON.stringify(body)); };
    const session = /(?:^|; )lab-session=([^;]+)/.exec(req.headers.cookie ?? '')?.[1];
    const role = sessions.get(session);
    const input = async () => {
      let body = ''; for await (const c of req) { body += c; if (body.length > 2048) throw new Error('size'); }
      return JSON.parse(body);
    };
    if (url.pathname === '/account') return role ? html(res, 200, `<p data-testid="account-role">${role}</p>`) : html(res, 401, '<h1>Practice session required</h1>');
    if (url.pathname === '/admin') return html(res, role === 'Admin' ? 200 : role ? 403 : 401,
      role === 'Admin' ? '<h1>Admin dashboard</h1>' : '<h1>Access denied</h1>');
    if (url.pathname === '/bookings' && req.method === 'GET') {
      if (!role) return html(res, 401, '<h1>Practice session required</h1>');
      const own = [...records.values()].filter(r => r.kind === 'role-booking' && r.role === role);
      return html(res, 200, '<h1>Bookings</h1>'+own.map(r=>`<p>${escape(r.reference)}</p>`).join(''));
    }
    if (url.pathname === '/api/bookings' && req.method === 'POST') {
      if (!['member','agent'].includes(role)) return json(403);
      let data; try { data = await input(); } catch { return json(400); }
      if (typeof data?.reference !== 'string' || !/^e2e-(member|agent)-[0-9a-f-]{36}$/.test(data.reference) || data.service !== 'standard') return json(400);
      const id = randomUUID();records.set(id,{id,kind:'role-booking',reference:data.reference,role});return json(201,{id});
    }
    if (url.pathname === '/api/reservations' && req.method === 'POST') {
      let data;try { data = await input(); } catch { return json(400); }
      if (typeof data?.reference !== 'string' || !/^pw-booking-[0-9a-f-]{36}$/.test(data.reference) ||
          typeof data.guestName !== 'string' || !data.guestName.trim() || data.roomType !== 'standard' || !Number.isInteger(data.nights) || data.nights<1 || data.nights>14) return json(400);
      if ([...records.values()].some(r => r.reference === data.reference)) return json(409);
      const id=randomUUID();records.set(id,{...data,id,kind:'reservation'});return json(201,{id,reference:data.reference});
    }
    const reservation = /^\/reservations\/([0-9a-f-]{36})$/.exec(url.pathname);
    if (reservation) {
      const r=records.get(reservation[1]);if (!r || r.kind!=='reservation') return json(404);
      return html(res,200,`<h1>${escape(r.guestName)}</h1><p>${escape(r.reference)}</p><p>Room: standard</p>`);
    }
    const support = '/api/test-support/';
    if (req.method === 'POST' && (url.pathname === support+'bookings' || /^\/api\/test-support\/bookings\/[0-9a-f-]{36}\/notes$/.test(url.pathname))) {
      let data; try { data=await input(); } catch { return json(400); }
      if (data?.owner!=='playwright-course' || typeof data.runId!=='string' || !data.runId.startsWith('pw-')) return json(400);
      const parent=url.pathname.endsWith('/notes') ? url.pathname.split('/')[4] : undefined;
      if (parent && !records.has(parent)) return json(404);
      const id=randomUUID();const record={...data,id,parent,kind:parent?'booking-note':'booking'};
      records.set(id,record);return json(201,{id});
    }
    const match=/^\/api\/(test-support\/(bookings|booking-notes)|bookings|reservations)\/([0-9a-f-]{36})$/.exec(url.pathname);
    if (match) {
      const r=records.get(match[3]);if (!r) return json(404);
      const expected = match[1]==='bookings' ? 'role-booking' : match[1]==='reservations' ? 'reservation' : match[2]==='booking-notes' ? 'booking-note' : 'booking';
      if (r.kind!==expected) return json(404);
      if (r.kind==='role-booking' && r.role!==role) return json(403);
      if (req.method==='GET') return json(200,r);
      if (req.method==='DELETE') {
        if ([...records.values()].some(child=>child.parent===r.id)) return json(409,{error:'dependent note remains'});
        records.delete(r.id);audit.push({action:'deleted',id:r.id,kind:r.kind});return json(204);
      }
    }
    return json(404);
  });
  server.listen(0,'127.0.0.1');await once(server,'listening');
  const origin=`http://127.0.0.1:${server.address().port}`;
  return {origin,remaining:()=>records.size,audit,
    // In-process test data only. There is no HTTP endpoint issuing a chosen role.
    newSyntheticCookie(role) {
      if (!roles.includes(role)) throw new Error('Unknown synthetic role');
      const id=randomUUID();sessions.set(id,role);
      return {name:'lab-session',value:id,url:origin,httpOnly:true,sameSite:'Strict'};
    },
    close:()=>new Promise((resolve,reject)=>server.close(e=>e?reject(e):resolve()))};
}

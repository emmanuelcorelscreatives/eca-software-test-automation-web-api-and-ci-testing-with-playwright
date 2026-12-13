import { randomUUID } from 'node:crypto';
import { once } from 'node:events';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { promisify } from 'node:util';

const html = await readFile(new URL('./index.html', import.meta.url));
const checkout = await readFile(new URL('./quality/checkout.html', import.meta.url), 'utf8');
const todo = await readFile(new URL('./quality/todo.html', import.meta.url), 'utf8');
const slots = new Set(['morning', 'afternoon']);

// This synthetic exercise does not implement accounts, real capacity, or billing.
export async function startBookingApp({ storedStatus = 'confirmed', qualityScenario = 'healthy' } = {}) {
  const bookings = new Map();
  const server = createServer(async (req, res) => {
    const send = (status, payload, type = 'application/json; charset=utf-8') => {
      res.writeHead(status, { 'content-type': type, 'cache-control': 'no-store' });
      res.end(type.startsWith('application/json') ? JSON.stringify(payload) : payload);
    };
    const path = req.url.split('?', 1)[0];
    if (req.method === 'GET' && path === '/') return send(200, html, 'text/html; charset=utf-8');
    if (req.method === 'GET' && path === '/lesson26') {
      const page = qualityScenario === 'missing-label'
        ? checkout.replace('<label for="receipt-email">Email for receipt</label>', '<span>Email for receipt</span>')
        : checkout;
      return send(200, page, 'text/html; charset=utf-8');
    }
    if (req.method === 'GET' && path === '/lesson28') {
      const page = qualityScenario === 'missing-strike' ? todo.replace('<body>', '<body class="seeded">') : todo;
      return send(200, page, 'text/html; charset=utf-8');
    }
    if (req.method === 'GET' && path === '/health') return send(200, { ready: true });
    if (req.method === 'POST' && path === '/api/bookings') {
      let input;
      try {
        const chunks = [];
        let size = 0;
        for await (const chunk of req.iterator({ destroyOnReturn: false })) {
          size += chunk.length;
          if (size > 4096) {
            res.setHeader('connection', 'close');
            return send(413, { code: 'BODY_TOO_LARGE' });
          }
          chunks.push(chunk);
        }
        input = JSON.parse(Buffer.concat(chunks).toString('utf8'));
      } catch {
        return send(400, { code: 'INVALID_JSON' });
      }
      const name = typeof input?.customerName === 'string' ? input.customerName.trim() : '';
      if (!name || name.length > 80 || !slots.has(input?.slot)) {
        return send(422, { code: 'INVALID_BOOKING' });
      }
      // A duplicate is the same synthetic name + slot, not a global slot limit.
      for (const saved of bookings.values()) {
        if (saved.customerName === name && saved.slot === input.slot) {
          return send(409, { code: 'BOOKING_EXISTS' });
        }
      }
      const booking = { id: randomUUID(), customerName: name, slot: input.slot, status: 'confirmed' };
      // The optional lesson defect changes the stored result only, not the create response.
      bookings.set(booking.id, { ...booking, status: storedStatus });
      return send(201, booking);
    }
    if (req.method === 'GET' && path.startsWith('/api/bookings/')) {
      const booking = bookings.get(path.slice('/api/bookings/'.length));
      if (booking) return send(200, booking);
    }
    return send(404, { code: 'NOT_FOUND' });
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  return {
    baseURL: `http://127.0.0.1:${server.address().port}`,
    close: () => promisify(server.close.bind(server))(),
  };
}

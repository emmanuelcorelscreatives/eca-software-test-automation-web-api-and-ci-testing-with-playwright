import { createServer } from 'node:http';
import { once } from 'node:events';

export async function startBookingLab() {
  const bookings = new Map();
  let duplicateObserved = false;
  const waiters = new Set();
  const server = createServer(async (req, res) => {
    const send = (status, body) => {
      res.writeHead(status, { 'content-type': 'application/json' });
      res.end(body === undefined ? undefined : JSON.stringify(body));
    };
    if (req.method === 'POST' && req.url === '/api/bookings') {
      let data;
      try {
        const chunks = []; let size = 0;
        for await (const chunk of req) {
          size += chunk.length; if (size > 1024) return send(413);
          chunks.push(chunk);
        }
        data = JSON.parse(Buffer.concat(chunks).toString());
      } catch { return send(400); }
      const { reference, status } = data ?? {};
      if (typeof reference !== 'string' || !/^[a-zA-Z0-9-]{1,64}$/.test(reference) ||
          !['Confirmed', 'Pending'].includes(status)) return send(400);
      if (bookings.has(reference)) {
        duplicateObserved = true;
        for (const release of waiters) release();
        return send(409, { error: 'reference already exists' });
      }
      bookings.set(reference, status);
      return send(201, { reference, status });
    }
    if (req.method === 'GET' && req.url === '/lab/duplicate-observed') {
      // Teaching gate: hold the first owner's record until a duplicate attempt arrives.
      if (duplicateObserved) return send(200, { duplicateObserved });
      let release;
      const finish = () => { clearTimeout(timer); waiters.delete(release); };
      release = () => { finish(); send(200, { duplicateObserved: true }); };
      const timer = setTimeout(() => { finish(); send(408, { duplicateObserved: false }); }, 12_000);
      res.once('close', finish);
      waiters.add(release);
      return;
    }
    const match = /^\/(api\/bookings|bookings)\/([a-zA-Z0-9-]{1,64})$/.exec(req.url);
    if (!match || !bookings.has(match[2])) return send(404);
    const [, route, reference] = match;
    const status = bookings.get(reference);
    if (route === 'api/bookings' && req.method === 'DELETE') {
      bookings.delete(reference); return send(204);
    }
    if (route === 'bookings' && req.method === 'GET') {
      res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
      return res.end(`<!doctype html><html lang="en"><title>Booking record</title><main><h1>${status}</h1><p>${reference}</p></main></html>`);
    }
    return send(404);
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  return { origin: `http://127.0.0.1:${server.address().port}`,
    close: () => new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve())) };
}

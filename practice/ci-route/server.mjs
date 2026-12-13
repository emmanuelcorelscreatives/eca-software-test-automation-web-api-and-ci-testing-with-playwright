import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { once } from 'node:events';

export async function serve(builtFile, mode) {
  // Missing build fails before binding. Never fall back to source or a live server.
  const page = await readFile(builtFile);
  const server = createServer((req, res) => {
    const reply = (code, type, body) => res.writeHead(code, {'content-type':type, 'cache-control':'no-store'}).end(body);
    if (req.method === 'GET' && req.url === '/health') return reply(200, 'text/plain', 'ok');
    if (req.method === 'GET' && req.url === '/') return reply(200, 'text/html; charset=utf-8', page);
    if (req.method === 'POST' && req.url === '/api/checkout' && mode !== 'build') {
      req.resume();
      return reply(200, 'application/json', JSON.stringify({status: mode === 'pending' ? 'pending' : 'confirmed'}));
    }
    return reply(404, 'text/plain', 'Not found');
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const origin = `http://127.0.0.1:${server.address().port}`;
  return { origin, close: () => new Promise((ok, fail) => {
    server.close(err => err ? fail(err) : ok());
    server.closeAllConnections();
  }) };
}

import { createServer } from 'node:http';
import { once } from 'node:events';

export async function startReference() {
  const server = createServer((req, res) => {
    if (req.method === 'GET' && req.url === '/api/inventory/BOOK-42') {
      res.writeHead(200, { 'content-type': 'application/json' });
      return res.end(JSON.stringify({ sku: 'BOOK-42', availability: 'available',
        availableQuantity: 3, unitPriceCents: 12900, currency: 'USD', warehouseCode: 'EAST' }));
    }
    if (req.method === 'GET' && req.url === '/') {
      res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
      return res.end(`<!doctype html><html lang="en"><title>Inventory consumer</title>
        <h1>BOOK-42</h1><button>Check stock</button><p role="status"></p>
        <script>document.querySelector('button').onclick = async () => {
          const response = await fetch('/api/inventory/BOOK-42');
          const item = await response.json();
          document.querySelector('[role=status]').textContent = item.availability === 'available'
            ? 'Available: ' + item.unitPriceCents + ' ' + item.currency + ' cents' : 'Unavailable';
        };</script></html>`);
    }
    res.writeHead(404); res.end();
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  return { origin: `http://127.0.0.1:${server.address().port}`,
    close: () => new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve())) };
}

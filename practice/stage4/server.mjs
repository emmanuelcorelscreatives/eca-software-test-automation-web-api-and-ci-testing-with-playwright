import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { once } from 'node:events';

export async function startStage4(mode) {
  const counters = { paymentCalls: 0 };
  const pages = { '/fruits': 'fruits.html', '/stock': 'stock.html', '/payment': 'payment.html',
    '/review': mode === 'fixed' ? 'review-fixed.html' : 'review-starter.html' };
  const server = createServer(async (req, res) => {
    const url = new URL(req.url, 'http://127.0.0.1');
    const send = (status, data) => {
      res.writeHead(status, { 'content-type': 'application/json' }); res.end(JSON.stringify(data));
    };
    if (req.method === 'GET' && Object.hasOwn(pages, url.pathname)) {
      res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
      return res.end(readFileSync(new URL(`./pages/${pages[url.pathname]}`, import.meta.url)));
    }
    if (req.method === 'GET' && url.pathname === '/api/fruits') return send(200, [{name:'Apple',id:1}]);
    if (req.method === 'GET' && url.pathname === '/api/stock') return send(200, {available:true});
    if (req.method === 'GET' && url.pathname === '/api/inventory') {
      const attempt = url.searchParams.get('attempt');
      if (!['1','2'].includes(attempt)) return send(400, {error:'unsupported_attempt'});
      return send(200, attempt === '1' ? {availability:'unavailable',reason:'sold_out'} : {availability:'available',reason:null});
    }
    if (req.method === 'POST' && url.pathname === '/api/payments') {
      counters.paymentCalls++;
      try {
        let raw = ''; for await (const chunk of req) { raw += chunk; if (raw.length > 1024) return send(413, {code:'TOO_LARGE'}); }
        const input = JSON.parse(raw);
        if (input.paymentMethod === 'unavailable') return send(503, {code:'PAYMENT_UNAVAILABLE', message:'Payment is temporarily unavailable'});
        if (input.paymentMethod === 'card') return send(200, {status:'confirmed',orderId:'ord_demo_001'});
        return send(400, {code:'INVALID_METHOD'});
      } catch { return send(400, {code:'INVALID_REQUEST'}); }
    }
    return send(404, {code:'NOT_FOUND'});
  });
  server.listen(0, '127.0.0.1'); await once(server, 'listening');
  return { origin:`http://127.0.0.1:${server.address().port}`, counters,
    close:() => new Promise((resolve,reject) => server.close(e => e ? reject(e) : resolve())) };
}

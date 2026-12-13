import { test as base, expect } from '@playwright/test';
import { resolve } from 'node:path';
import { serve } from './server.mjs';
export { expect };
export const test = base.extend<{ origin: string }>({
  origin: async ({ context, request }, use, info) => {
    const server = await serve(resolve(process.env.OFFLINE_RUN!, 'dist/index.html'), process.env.OFFLINE_MODE);
    try {
      await context.route('**/*', route => new URL(route.request().url()).origin === server.origin ? route.continue() : route.abort());
      const health = await request.get(`${server.origin}/health`, {timeout:3000, maxRedirects:0});
      expect(health.status()).toBe(200);
      expect(await health.text()).toBe('ok');
      await info.attach('native-engine', {body:context.browser()!.version(),contentType:'text/plain'});
      await use(server.origin);
    } finally { await server.close(); }
  },
});

import { readFile } from 'node:fs/promises';
import { test as base, expect } from '@playwright/test';
export { expect };
export const test = base.extend<{ load: (name: string, edit?: (html: string) => string) => Promise<void> }>({
  load: async ({ page, context }, use) => {
    await context.route('**/*', route => route.abort());
    await use(async (name, edit = html => html) => {
      const html = await readFile(new URL(`./demo/${name}.html`, import.meta.url), 'utf8');
      await page.setContent(edit(html));
      await page.evaluate(() => document.fonts.ready.then(() => undefined));
    });
  },
});
export const screenshot = { animations: 'disabled', caret: 'hide', scale: 'css', maxDiffPixels: 0 } as const;

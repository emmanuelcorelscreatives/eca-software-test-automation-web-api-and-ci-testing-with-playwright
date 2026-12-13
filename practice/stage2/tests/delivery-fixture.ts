import type { Page } from '@playwright/test';
import { test as base } from './fixtures';

type DeliveryFixtures = {
  deliveryPage: Page;
};

export const test = base.extend<DeliveryFixtures>({
  deliveryPage: async ({ page }, use) => {
    await page.setContent(`
      <main>
        <h1>Delivery options</h1>
        <fieldset>
          <legend>Choose delivery</legend>
          <label><input type="radio" name="delivery" value="standard" checked>Standard</label>
          <label><input type="radio" name="delivery" value="express">Express</label>
        </fieldset>
      </main>
    `);
    await use(page);
  },
});

export { expect } from '@playwright/test';

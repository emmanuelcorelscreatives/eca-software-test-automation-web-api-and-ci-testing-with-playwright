import { test, expect } from './delivery-fixture';

test('express can be selected', async ({ deliveryPage }) => {
  await deliveryPage.getByRole('radio', { name: 'Express' }).check();
  await expect(deliveryPage.getByRole('radio', { name: 'Express' })).toBeChecked();
});

test('standard is the initial selection', async ({ deliveryPage }) => {
  await expect(deliveryPage.getByRole('radio', { name: 'Standard' })).toBeChecked();
  await expect(deliveryPage.getByRole('radio', { name: 'Express' })).not.toBeChecked();
});

import { test, expect } from '@playwright/test';

test('add a product to the cart and verify the total', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Samsung galaxy s6', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Samsung galaxy s6', level: 2 })).toBeVisible();

  const productAddedPromise = page.waitForEvent('dialog');
  await page.getByRole('link', { name: 'Add to cart', exact: true }).click();
  const productAddedDialog = await productAddedPromise;
  expect(productAddedDialog.message()).toBe('Product added');
  await productAddedDialog.accept();

  await page.getByRole('link', { name: 'Cart', exact: true }).click();
  await expect(page.getByRole('row').filter({ hasText: 'Samsung galaxy s6' })).toBeVisible();
  await expect(page.getByRole('heading', { name: '360', level: 3 })).toBeVisible();
});
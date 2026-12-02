import { test, expect } from '../fixtures/test-fixtures';

test('seed: catalog loads through the shared page fixture', async ({ page, inventoryPage }) => {
  await page.goto('/');
  await expect(inventoryPage.productCards.first()).toBeVisible();
  await expect(inventoryPage.productCards).not.toHaveCount(0);
});

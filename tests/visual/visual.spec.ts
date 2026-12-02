import { test, expect } from '../../fixtures/test-fixtures';
import { testProducts } from '../../utils/test-data';

test('login dialog visual regression', async ({ page, inventoryPage }) => {
  await page.goto('/');
  await inventoryPage.expectItemCount(9);
  await page.waitForFunction(() => Array.from(document.images).every((image) => image.complete));
  await page.getByRole('link', { name: 'Log in', exact: true }).click();
  await expect(page.getByRole('dialog', { name: 'Log in' })).toBeVisible();
  await expect(page).toHaveScreenshot('login.png', {
    fullPage: true,
    mask: [page.locator('.carousel')],
  });
});

test('product catalog visual regression', async ({ page, inventoryPage }) => {
  await page.goto('/');
  await inventoryPage.expectItemCount(9);
  await page.waitForFunction(() => Array.from(document.images).every((image) => image.complete));
  await expect(inventoryPage.productCards.first()).toBeVisible();
  await page.screenshot({ path: 'reports/screenshots/inventory-actual.png', fullPage: true });
  await expect(page).toHaveScreenshot('inventory.png', {
    fullPage: true,
    mask: [page.locator('.carousel')],
  });
  await expect(page.getByRole('link', { name: testProducts.featured, exact: true })).toBeVisible();
});

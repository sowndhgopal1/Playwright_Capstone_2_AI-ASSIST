import { test, expect, registerAndLogin } from '../../fixtures/test-fixtures';
import { testProducts, testUsers } from '../../utils/test-data';

test('register and log in with a new account', async ({ page }) => {
  const user = await registerAndLogin(page);
  await expect(page.locator('#nameofuser')).toHaveText(`Welcome ${user.username}`);
});

test('add a product to the cart and view it', async ({ page, inventoryPage, cartPage }) => {
  await registerAndLogin(page);
  await inventoryPage.addToCart(testProducts.featured);
  await inventoryPage.gotoCart();

  await expect(cartPage.cartItems).toHaveCount(1);
  await expect(cartPage.cartItems.first()).toContainText(testProducts.featured);
  await expect(page.getByRole('heading', { name: '360', level: 3 })).toBeVisible();
});

test('remove a product from the cart', async ({ page, inventoryPage, cartPage }) => {
  await registerAndLogin(page);
  await inventoryPage.addToCart(testProducts.featured);
  await inventoryPage.gotoCart();
  await cartPage.removeProduct(testProducts.featured);

  await cartPage.expectItemCount(0);
});

test('complete checkout with test data', async ({ page, inventoryPage, cartPage, checkoutPage }) => {
  await registerAndLogin(page);
  await inventoryPage.addToCart(testProducts.featured);
  await inventoryPage.gotoCart();
  await cartPage.expectItemCount(1);
  await cartPage.expectTotal('360');
  await cartPage.openOrderForm();
  await expect(checkoutPage.orderDialog).toBeVisible();
  await checkoutPage.enterDetails(testUsers.checkout);
  await checkoutPage.purchase();

  await expect(checkoutPage.confirmation).toContainText('Thank you for your purchase!');
  await expect(checkoutPage.confirmation).toContainText('Amount: 360 USD');
});

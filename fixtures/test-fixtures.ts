import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { createTestUser } from '../utils/test-data';

type Pages = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
};

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  inventoryPage: async ({ page }, use) => use(new InventoryPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
});

export async function registerAndLogin(page: import('@playwright/test').Page) {
  const user = createTestUser();
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  const signUpMessage = await loginPage.signUp(user.username, user.password);
  if (signUpMessage !== 'Sign up successful.') {
    throw new Error(`Account registration failed: ${signUpMessage}`);
  }
  await loginPage.login(user.username, user.password);
  return user;
}

export { expect } from '@playwright/test';

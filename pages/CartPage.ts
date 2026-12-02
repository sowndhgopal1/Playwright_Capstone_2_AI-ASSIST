import { expect, Locator, Page } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;
  readonly total: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItems = page.locator('#tbodyid > tr');
    this.checkoutButton = page.getByRole('button', { name: 'Place Order' });
    this.total = page.locator('#totalp');
  }

  async goto() {
    await this.page.goto('/cart.html');
  }

  async removeProduct(productName: string) {
    const row = this.cartItems.filter({ hasText: productName });
    await row.getByRole('link', { name: 'Delete' }).click();
  }

  async expectItemCount(count: number) {
    await expect(this.cartItems).toHaveCount(count);
  }

  async expectTotal(amount: string) {
    await expect(this.total).toHaveText(amount);
  }

  async openOrderForm() {
    await this.checkoutButton.click();
  }
}

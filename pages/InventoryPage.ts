import { expect, Locator, Page } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly productCards: Locator;
  readonly productTitles: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productCards = page.locator('#tbodyid .card');
    this.productTitles = this.productCards.locator('.card-title a');
  }

  async openProduct(productName: string) {
    await this.page.getByRole('link', { name: productName, exact: true }).click();
    await expect(this.page.getByRole('heading', { name: productName, level: 2 })).toBeVisible();
  }

  async addCurrentProductToCart() {
    const dialogPromise = this.page.waitForEvent('dialog');
    await this.page.getByRole('link', { name: 'Add to cart', exact: true }).click();
    const dialog = await dialogPromise;
    const message = dialog.message();
    await dialog.accept();
    return message;
  }

  async addToCart(productName: string) {
    await this.openProduct(productName);
    return this.addCurrentProductToCart();
  }

  async expectItemCount(count: number) {
    await expect(this.productCards).toHaveCount(count);
  }

  async gotoCart() {
    await this.page.getByRole('link', { name: 'Cart', exact: true }).click();
  }
}

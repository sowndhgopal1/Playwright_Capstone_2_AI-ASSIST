import { Locator, Page } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly orderDialog: Locator;
  readonly name: Locator;
  readonly country: Locator;
  readonly city: Locator;
  readonly card: Locator;
  readonly month: Locator;
  readonly year: Locator;
  readonly purchaseButton: Locator;
  readonly confirmation: Locator;

  constructor(page: Page) {
    this.page = page;
    this.orderDialog = page.getByRole('dialog', { name: 'Place order' });
    this.name = page.locator('#name');
    this.country = page.locator('#country');
    this.city = page.locator('#city');
    this.card = page.locator('#card');
    this.month = page.locator('#month');
    this.year = page.locator('#year');
    this.purchaseButton = this.orderDialog.getByRole('button', { name: 'Purchase' });
    this.confirmation = page.locator('.sweet-alert');
  }

  async enterDetails(details: {
    name: string;
    country: string;
    city: string;
    card: string;
    month: string;
    year: string;
  }) {
    await this.name.fill(details.name);
    await this.country.fill(details.country);
    await this.city.fill(details.city);
    await this.card.fill(details.card);
    await this.month.fill(details.month);
    await this.year.fill(details.year);
  }

  async purchase() {
    await this.purchaseButton.click();
  }
}

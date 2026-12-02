import { expect, Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly signUpLink: Locator;
  readonly loginLink: Locator;
  readonly signUpDialog: Locator;
  readonly loginDialog: Locator;
  readonly signUpUsername: Locator;
  readonly signUpPassword: Locator;
  readonly username: Locator;
  readonly password: Locator;
  readonly welcomeMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.signUpLink = page.getByRole('link', { name: 'Sign up', exact: true });
    this.loginLink = page.getByRole('link', { name: 'Log in', exact: true });
    this.signUpDialog = page.getByRole('dialog', { name: 'Sign up' });
    this.loginDialog = page.getByRole('dialog', { name: 'Log in' });
    this.signUpUsername = page.locator('#sign-username');
    this.signUpPassword = page.locator('#sign-password');
    this.username = page.locator('#loginusername');
    this.password = page.locator('#loginpassword');
    this.welcomeMessage = page.locator('#nameofuser');
  }

  async goto() {
    await this.page.goto('/');
  }

  async signUp(username: string, password: string) {
    await this.signUpLink.click();
    await expect(this.signUpDialog).toBeVisible();
    await this.signUpUsername.fill(username);
    await this.signUpPassword.fill(password);
    const dialogPromise = this.page.waitForEvent('dialog');
    await this.signUpDialog.getByRole('button', { name: 'Sign up' }).click();
    const dialog = await dialogPromise;
    const message = dialog.message();
    await dialog.accept();
    return message;
  }

  async login(username: string, password: string) {
    await this.loginLink.click();
    await expect(this.loginDialog).toBeVisible();
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginDialog.getByRole('button', { name: 'Log in' }).click();
    await expect(this.welcomeMessage).toHaveText(`Welcome ${username}`);
  }
}

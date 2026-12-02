import { test, expect } from '@playwright/test';

test('register and log in with a new account', async ({ page }) => {
  const username = `pw_capstone_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  const password = 'PlaywrightTest!2026';

  await page.goto('/');
  await page.getByRole('link', { name: 'Sign up', exact: true }).click();
  await page.locator('#sign-username').fill(username);
  await page.locator('#sign-password').fill(password);

  const registrationDialogPromise = page.waitForEvent('dialog');
  await page.getByRole('dialog', { name: 'Sign up' }).getByRole('button', { name: 'Sign up', exact: true }).click();
  const registrationDialog = await registrationDialogPromise;
  expect(registrationDialog.message()).toBe('Sign up successful.');
  await registrationDialog.accept();

  await page.getByRole('link', { name: 'Log in', exact: true }).click();
  await page.locator('#loginusername').fill(username);
  await page.locator('#loginpassword').fill(password);
  await page.getByRole('dialog', { name: 'Log in' }).getByRole('button', { name: 'Log in', exact: true }).click();

  await expect(page.locator('#nameofuser')).toHaveText(`Welcome ${username}`);
});
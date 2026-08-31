import { test, expect } from '@playwright/test';

test('Login Test', async ({ page }) => {
  await page.goto('https://automationpractice.techwithjatin.com/');
  await page.getByRole('link', { name: 'Sign in' }).click();
//   await page.locator('#email').click();
  await page.locator('#email').fill(process.env.EMAIL);
//   await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.PASSWORD);
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByRole('heading', { name: 'Authentication' })).toBeVisible();
});
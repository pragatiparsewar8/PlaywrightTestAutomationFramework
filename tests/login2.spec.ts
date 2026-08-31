import { test, expect } from '@playwright/test';
import { getUserData } from '../data/user.data';

test('Login Test', async ({ page }) => {
  await page.goto('https://automationpractice.techwithjatin.com/');
  await page.getByRole('link', { name: 'Sign in' }).click();
  await page.locator('#email').fill(getUserData().emailAddress);
  await page.getByRole('textbox', { name: 'Password' }).fill(getUserData().password);
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByRole('heading', { name: 'Authentication' })).toBeVisible();
});
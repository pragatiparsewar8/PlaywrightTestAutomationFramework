import { test, expect } from '@playwright/test';
import { getCustomerInfo } from '../data/customerinfo.data';

test('test', async ({ page }) => {
  await page.goto('https://automationpractice.techwithjatin.com/');
  await page.getByRole('link', { name: 'Sign in' }).click();
  await page.locator('#email_create').click();
  await page.locator('#email_create').fill(getCustomerInfo().email);
  await page.getByRole('button', { name: ' Create an account' }).click();
  await page.getByRole('radio', { name: 'Mrs.' }).check();
  await page.getByRole('textbox', { name: 'First name *' }).click();
  await page.getByRole('textbox', { name: 'First name *' }).fill(getCustomerInfo().name);
  await page.getByRole('textbox', { name: 'Last name *' }).click();
  await page.getByRole('textbox', { name: 'Last name *' }).fill('p');
  await page.getByRole('textbox', { name: 'Email *' }).click();
  await page.getByRole('textbox', { name: 'Email *' }).click();
  await page.getByRole('textbox', { name: 'Password *' }).click();
  await page.getByRole('textbox', { name: 'Password *' }).fill('Pragati@84');
  await page.locator('#days').selectOption('9');
  await page.locator('#months').selectOption('7');
  await page.locator('#years').selectOption('2005');
  await page.getByRole('checkbox', { name: 'Sign up for our newsletter!' }).check();
  await page.getByRole('checkbox', { name: 'Receive special offers from' }).check();
  await page.getByRole('button', { name: 'Register ' }).click();
  await expect(page.locator('#center_column')).toContainText('Your account has been created.');
});
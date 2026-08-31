import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/homepage';

test('Login Test', async ({ page }) => {
  const email = process.env.EMAIL || 'testuser@example.com';
  const password = process.env.PASSWORD || 'Test@123';

  const homePage = new HomePage(page);
  await homePage.goto();
  const loginPage = await homePage.goToLoginPage();
  
  const myAccountPage =await loginPage.doLoginWith(email, password);
  await myAccountPage.verifyAuthenticationHeadingVisible();
});

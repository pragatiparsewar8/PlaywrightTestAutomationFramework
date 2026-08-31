// pages/LoginPage.ts
import { Page } from '@playwright/test';
import { MyAccountPage } from './MyAccountPage';

export class LoginPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('https://automationpractice.techwithjatin.com/');
  }

  async doLoginWith(email: string, password: string):Promise<MyAccountPage> {
    await this.page.getByRole('link', { name: 'Sign in' }).click();
    await this.page.locator('#email').fill(email);
    await this.page.getByRole('textbox', { name: 'Password' }).fill(password);
    await this.page.getByRole('button', { name: 'Sign in' }).click();
    const myAccountPage = new MyAccountPage(this.page);
    return myAccountPage;
  }
}

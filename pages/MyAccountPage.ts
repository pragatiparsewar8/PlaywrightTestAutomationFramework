// pages/MyAccountPage.ts
import { Page, Locator, expect } from '@playwright/test';

export class MyAccountPage {
  readonly page: Page;
  readonly authHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    // Initialize locator for the Authentication heading
    this.authHeading = page.getByRole('heading', { name: 'Authentication' });
  }

  async verifyAuthenticationHeadingVisible(): Promise<boolean> {
    return await this.authHeading.isVisible();
  }
}

import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  }

  async login(username: string, password: string) {
    await this.page.fill('input[name="username"]', username);
    await this.page.fill('input[name="password"]', password);
    await this.page.click('button[type="submit"]');
  }

  async getErrorCount() {
    return this.page.locator('.oxd-input-group__message');
  }

  async getSubmitButton() {
  return this.page.locator('button[type="submit"]');
}

async clickLoginButton() {
  await this.page.click('button[type="submit"]');
}

async getInvalidCredentialsAlert() {
  return this.page.locator('.oxd-alert-content');
}
}
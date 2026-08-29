import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { invalidUsers } from '../test-data/users';

let loginPage: LoginPage;

test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page);
  await loginPage.goto();
});

for (const user of invalidUsers) {
  test(`Login invalide - ${user.description}`, async ({ page }) => {
    await loginPage.login(user.username, user.password);
    await expect(await loginPage.getInvalidCredentialsAlert()).toBeVisible();
  });
}


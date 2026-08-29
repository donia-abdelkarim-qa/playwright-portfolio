import { test, expect } from '@playwright/test';

test('mon premier test', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await expect(page).toHaveTitle(/'OrangeHRM'/);
  console.log('La page est chargée avec le bon titre');
});

test('login', async ({ page }) => {
  
  await page.
});

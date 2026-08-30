import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { EmployeeListPage } from '../pages/EmployeeListPage';

let loginPage: LoginPage;
let employeeList: EmployeeListPage;

test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('Admin', 'admin123');
  await page.waitForURL('**/dashboard/**');
  employeeList = new EmployeeListPage(page);
  await employeeList.goto();
});

test('Recherche par nom', async ({ page }) => {
  await employeeList.searchByName('Sagar');
  await employeeList.clickSearch();
  await expect(await employeeList.getResultCount()).toHaveCount(1);
});

test('Reset remet les filtres à zéro', async ({ page }) => {
  await employeeList.searchByName('Sagar');
  await employeeList.clickReset();
  await expect(page.getByPlaceholder('Type for hints...').first()).toBeEmpty();
});
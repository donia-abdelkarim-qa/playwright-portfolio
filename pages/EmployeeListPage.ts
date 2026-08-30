import { Page } from '@playwright/test';

export class EmployeeListPage {
  constructor(private page: Page) {}

  async goto() {
  await this.page.goto(
    'https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList',
    { waitUntil: 'domcontentloaded' }
  );
}

  async searchByName(name: string) {
    await this.page.getByPlaceholder('Type for hints...').first().fill(name);
  }

  async selectEmploymentStatus(status: string) {
    await this.page.locator('.oxd-select-wrapper').first().click();
    await this.page.getByRole('option', { name: status }).click();
  }

  async selectInclude(status: string) {
    await this.page.locator('.oxd-select-wrapper').nth(1).click();
    await this.page.getByRole('option', { name: status }).click();
  }

  async selectJobTitle(title: string) {
    await this.page.locator('.oxd-select-wrapper').nth(2).click();
    await this.page.getByRole('option', { name: title }).click();
  }

  async selectSubUnit(unit: string) {
    await this.page.locator('.oxd-select-wrapper').nth(3).click();
    await this.page.getByRole('option', { name: unit }).click();
  }

  async clickSearch() {
    await this.page.getByRole('button', { name: 'Search' }).click();
  }

  async clickReset() {
    await this.page.getByRole('button', { name: 'Reset' }).click();
  }

  async getResultCount() {
    return this.page.locator('.oxd-table-row');
  }
}
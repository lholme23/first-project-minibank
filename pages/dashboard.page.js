import { expect } from '@playwright/test';

export class DashboardPage {
  constructor(page) {
    this.page = page;
    this.overviewHeading = page.getByRole('heading', { name: /overview/i });
    this.sidebarAccounts = page.getByRole('link', { name: /accounts/i });
    this.sidebarDashboard = page.getByRole('link', { name: /dashboard/i });
    this.searchInput = page.getByPlaceholder(/search/i).or(page.getByRole('searchbox'));
  }
//Assertions of what you expect to see on the dashboard
  async assertDashboard() {
    await expect(this.overviewHeading).toBeVisible();
    await expect(this.sidebarAccounts).toBeVisible();
    await expect(this.sidebarDashboard).toBeVisible();
 }

//Click Accounts in the sidebar
  async goToAccounts() {
    await this.sidebarAccounts.click();
  }

//Copy Acct Number
  async copyFirstAccountNumber () {
    const accountNumber = await this.page.locator("//p[contains(text(),'Account')]/following-sibling::div//p").first().innerText();
    console.log(accountNumber);
    const text = await accountNumber;
    return text.trim();
  };

// Go back to Dashboard
  async backToDashboard() {
    await this.sidebarDashboard.click();
  }

//Paste Acct Number in the Search Bar
  async searchFor(text){
    await this.searchInput.fill(text);
  }

//Take Screenshot
async screenshot(name = 'dashboard-search.png'){
    await this.page.screenshot({ path: `screenshots/${name}`, fullpage:true});
}
}
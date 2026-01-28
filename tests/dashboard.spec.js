import { test } from '@playwright/test';
import { LandingPage } from '../pages/landing.page';
import { LoginPage } from '../pages/login.page';
import { URLs, credentials } from '../test-data/credentials';
import { DashboardPage } from '../pages/dashboard.page';

 test('Mini Bank Full Test', async ({ page }) => {
  const landing = new LandingPage(page);
  const login = new LoginPage(page);
  const dashboard = new DashboardPage(page);
  
// Step 1: Go to the landing page and click login
await landing.goto(URLs.landing);
console.log("Open Mini Bank");
await landing.assertLandingLoaded();
console.log("1. Homepage Loaded");

await landing.clickLogin();
console.log("2. Logged in Button Clicked");
await login.assertLoaded();

// Step 3: Enter email and password
await login.login(credentials.valid.email, credentials.valid.password);
console.log("3. User Logged in Successfully");

// Step 4: Land on Dashboard page
await dashboard.assertonDashboard;
console.log("4. Dashboard Page Confirmed");

//Step 5: Accounts -> Copy number -> back -> search -> screenshot
await dashboard.goToAccounts();
console.log("5. Accounts Link Clicked");
const accountNumber = await dashboard.copyFirstAccountNumber ();
console.log("6. Account Number Copied");
await dashboard.backToDashboard();
console.log("7. Back to Dashboard");
await dashboard.searchFor(accountNumber);
console.log("8. Account Number Entered in Search");
await dashboard.screenshot('searched-account.png');
console.log("9. Screenshot Taken");
 });
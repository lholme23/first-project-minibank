import { expect } from '@playwright/test';
import { URLs } from '../test-data/credentials';

export class LandingPage {
  constructor(page) { //buttons, text, links (child to class as the parent)
    this.page = page;
    this.heroHeading = page.getByRole('heading', { name: 'Manage your finances seamlessly' });
    this.loginButton = page.getByRole('button', { name: /login/i });
    this.getStartedTop = page.getByRole('button', { name: /get started/i }).first();
    this.getStartedBottom = page.locator("//button[contains(text(), 'Get started')]");
  }

 async goto() {
    await this.page.goto(URLs.landing);
 }

  async assertLandingLoaded() {
    await expect(this.page).toHaveURL(URLs.landing);
    await expect(this.heroHeading).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }

  async clickLogin() {
    await this.loginButton.click();
  }

  async clickHeroGetStarted() {
    await this.getStartedTop.click();
  }

  async clickBottomGetStarted() {
    await this.getStartedBottom.click();
  }

  async goBackToLanding() {
    await expect(this.page).toHaveURL(URLs.login);
    await this.page.goBack();
    await expect(this.page).toHaveURL(URLs.landing);
  }
}
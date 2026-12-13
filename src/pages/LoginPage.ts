// src/pages/LoginPage.ts
// Page Object Model for the SauceDemo login page
// Built with GitHub Copilot assistance

import { Page, expect } from '@playwright/test';
import { LoginLocators } from '../locators/LoginLocators';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async navigate(): Promise<void> {
    await this.page.goto('/');
  }

  async login(username: string, password: string): Promise<void> {
    await this.page.fill(LoginLocators.usernameInput, username);
    await this.page.fill(LoginLocators.passwordInput, password);
    await this.page.click(LoginLocators.loginButton);
  }

  async getErrorMessage(): Promise<string> {
    return this.page.locator(LoginLocators.errorMessage).innerText();
  }

  async assertLoginPageVisible(): Promise<void> {
    await expect(this.page.locator(LoginLocators.loginLogo)).toBeVisible();
    await expect(this.page.locator(LoginLocators.usernameInput)).toBeVisible();
    await expect(this.page.locator(LoginLocators.passwordInput)).toBeVisible();
  }

  async assertErrorVisible(expectedMessage: string): Promise<void> {
    const errorLocator = this.page.locator(LoginLocators.errorMessage);
    await expect(errorLocator).toBeVisible();
    await expect(errorLocator).toContainText(expectedMessage);
  }
}

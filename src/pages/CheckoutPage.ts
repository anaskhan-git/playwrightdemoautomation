// src/pages/CheckoutPage.ts
import { Page, expect } from '@playwright/test';
import { CheckoutLocators } from '../locators/CheckoutLocators';

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  async fillShippingDetails(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.page.fill(CheckoutLocators.firstNameInput, firstName);
    await this.page.fill(CheckoutLocators.lastNameInput, lastName);
    await this.page.fill(CheckoutLocators.postalCodeInput, postalCode);
  }

  async continue(): Promise<void> {
    await this.page.click(CheckoutLocators.continueButton);
  }

  async finish(): Promise<void> {
    await this.page.click(CheckoutLocators.finishButton);
  }

  async assertOrderConfirmed(): Promise<void> {
    await expect(this.page.locator(CheckoutLocators.confirmationHeader)).toHaveText('Thank you for your order!');
    await expect(this.page.locator(CheckoutLocators.confirmationText)).toBeVisible();
  }

  async getTotalPrice(): Promise<string> {
    return this.page.locator(CheckoutLocators.summaryTotal).innerText();
  }

  private async readAmount(selector: string): Promise<number> {
    const text = await this.page.locator(selector).innerText();
    return parseFloat(text.replace(/[^0-9.]/g, ''));
  }

  async getSubtotal(): Promise<number> {
    return this.readAmount(CheckoutLocators.summarySubtotal);
  }

  async getTax(): Promise<number> {
    return this.readAmount(CheckoutLocators.summaryTax);
  }

  async getTotal(): Promise<number> {
    return this.readAmount(CheckoutLocators.summaryTotal);
  }

  async assertErrorVisible(message: string): Promise<void> {
    await expect(this.page.locator(CheckoutLocators.errorMessage)).toContainText(message);
  }
}

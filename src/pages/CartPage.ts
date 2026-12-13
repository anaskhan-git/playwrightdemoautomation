// src/pages/CartPage.ts
import { Page, expect } from '@playwright/test';
import { CartLocators } from '../locators/CartLocators';

export class CartPage {
  constructor(private readonly page: Page) {}

  async assertPageLoaded(): Promise<void> {
    await expect(this.page.locator(CartLocators.pageTitle)).toHaveText('Your Cart');
  }

  async getCartItemCount(): Promise<number> {
    return this.page.locator(CartLocators.cartItem).count();
  }

  async getItemNames(): Promise<string[]> {
    return this.page.locator(CartLocators.itemName).allInnerTexts();
  }

  async proceedToCheckout(): Promise<void> {
    await this.page.click(CartLocators.checkoutButton);
  }

  async removeItem(itemName: string): Promise<void> {
    await this.page.click(CartLocators.removeButtonFor(itemName));
  }

  async continueShopping(): Promise<void> {
    await this.page.click(CartLocators.continueShoppingButton);
  }

  async assertItemInCart(itemName: string): Promise<void> {
    const names = await this.getItemNames();
    expect(names).toContain(itemName);
  }
}

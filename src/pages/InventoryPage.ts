// src/pages/InventoryPage.ts
import { Page, expect } from '@playwright/test';
import { InventoryLocators } from '../locators/InventoryLocators';

export class InventoryPage {
  constructor(private readonly page: Page) {}

  async assertPageLoaded(): Promise<void> {
    await expect(this.page.locator(InventoryLocators.pageTitle)).toHaveText('Products');
    await expect(this.page.locator(InventoryLocators.inventoryContainer)).toBeVisible();
  }

  async addItemToCart(itemName: string): Promise<void> {
    await this.page.click(InventoryLocators.addToCartButton(itemName));
  }

  async removeItemFromCart(itemName: string): Promise<void> {
    await this.page.click(InventoryLocators.removeButton(itemName));
  }

  async getCartBadgeCount(): Promise<string> {
    return this.page.locator(InventoryLocators.cartBadge).innerText();
  }

  async openProduct(itemName: string): Promise<void> {
    await this.page.locator(InventoryLocators.itemName, { hasText: itemName }).click();
  }

  async isCartBadgeVisible(): Promise<boolean> {
    return this.page.locator(InventoryLocators.cartBadge).isVisible();
  }

  async navigateToCart(): Promise<void> {
    await this.page.click(InventoryLocators.cartLink);
  }

  async sortProducts(option: 'az' | 'za' | 'lohi' | 'hilo'): Promise<void> {
    await this.page.selectOption(InventoryLocators.sortDropdown, option);
  }

  async getAllProductNames(): Promise<string[]> {
    return this.page.locator(InventoryLocators.itemName).allInnerTexts();
  }

  async getAllProductPrices(): Promise<number[]> {
    const priceTexts = await this.page.locator(InventoryLocators.itemPrice).allInnerTexts();
    return priceTexts.map(p => parseFloat(p.replace('$', '')));
  }

  async logout(): Promise<void> {
    await this.page.click(InventoryLocators.burgerMenu);
    await this.page.click(InventoryLocators.logoutLink);
  }
}

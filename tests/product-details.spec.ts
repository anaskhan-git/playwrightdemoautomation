// tests/product-details.spec.ts
// Product detail page checks

import { test, expect } from '../src/utils/fixtures';
import { Products } from '../src/utils/TestData';

test.describe('Product Details — Tests', () => {

  test('should open the detail page of a product', async ({ authenticatedPage, page }) => {
    await authenticatedPage.openProduct(Products.backpack);
    await expect(page).toHaveURL(/inventory-item\.html/);
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText(Products.backpack);
    await expect(page.locator('[data-test="inventory-item-price"]')).toContainText('$');
  });

  test('should show the same price on list and detail pages', async ({ authenticatedPage, page }) => {
    const listPrice = await page
      .locator('[data-test="inventory-item"]', { hasText: Products.bikeLight })
      .locator('[data-test="inventory-item-price"]')
      .innerText();
    await authenticatedPage.openProduct(Products.bikeLight);
    await expect(page.locator('[data-test="inventory-item-price"]')).toHaveText(listPrice);
  });

  test('should add a product to cart from its detail page', async ({ authenticatedPage, page }) => {
    await authenticatedPage.openProduct(Products.backpack);
    await page.locator('[data-test^="add-to-cart"]').click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
  });

  test('should return to the product list with Back to products', async ({ authenticatedPage, page }) => {
    await authenticatedPage.openProduct(Products.backpack);
    await page.locator('[data-test="back-to-products"]').click();
    await expect(page).toHaveURL(/inventory\.html/);
  });

});

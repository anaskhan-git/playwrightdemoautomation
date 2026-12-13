// tests/inventory.spec.ts
// Inventory/Products page test suite for SauceDemo
// Built with GitHub Copilot assistance

import { test, expect } from '../src/utils/fixtures';
import { Products } from '../src/utils/TestData';

test.describe('Inventory — Product Listing Tests', () => {

  test('should display products page after login', async ({ authenticatedPage }) => {
    await authenticatedPage.assertPageLoaded();
  });

  test('should add a single item to cart and show badge', async ({ authenticatedPage }) => {
    await authenticatedPage.addItemToCart(Products.backpack);
    const badge = await authenticatedPage.getCartBadgeCount();
    expect(badge).toBe('1');
  });

  test('should add multiple items to cart', async ({ authenticatedPage }) => {
    await authenticatedPage.addItemToCart(Products.backpack);
    await authenticatedPage.addItemToCart(Products.bikeLight);
    const badge = await authenticatedPage.getCartBadgeCount();
    expect(badge).toBe('2');
  });

  test('should remove item from cart', async ({ authenticatedPage }) => {
    await authenticatedPage.addItemToCart(Products.backpack);
    await authenticatedPage.removeItemFromCart(Products.backpack);
    expect(await authenticatedPage.isCartBadgeVisible()).toBe(false);
  });

  test('should sort products A to Z', async ({ authenticatedPage }) => {
    await authenticatedPage.sortProducts('az');
    const names = await authenticatedPage.getAllProductNames();
    const sorted = [...names].sort();
    expect(names).toEqual(sorted);
  });

  test('should sort products Z to A', async ({ authenticatedPage }) => {
    await authenticatedPage.sortProducts('za');
    const names = await authenticatedPage.getAllProductNames();
    const sorted = [...names].sort().reverse();
    expect(names).toEqual(sorted);
  });

  test('should sort products by price low to high', async ({ authenticatedPage }) => {
    await authenticatedPage.sortProducts('lohi');
    const prices = await authenticatedPage.getAllProductPrices();
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });

  test('should sort products by price high to low', async ({ authenticatedPage }) => {
    await authenticatedPage.sortProducts('hilo');
    const prices = await authenticatedPage.getAllProductPrices();
    const sorted = [...prices].sort((a, b) => b - a);
    expect(prices).toEqual(sorted);
  });

  test('should logout successfully', async ({ authenticatedPage, page }) => {
    await authenticatedPage.logout();
    await expect(page).toHaveURL('/');
  });

});

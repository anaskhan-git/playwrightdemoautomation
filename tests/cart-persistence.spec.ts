// tests/cart-persistence.spec.ts
// Cart state across reloads, navigation and removals

import { test, expect } from '../src/utils/fixtures';
import { Products } from '../src/utils/TestData';

test.describe('Cart — Persistence Tests', () => {

  test('should keep cart items after a page reload', async ({ authenticatedPage, page }) => {
    await authenticatedPage.addItemToCart(Products.backpack);
    await page.reload();
    expect(await authenticatedPage.getCartBadgeCount()).toBe('1');
  });

  test('should keep the badge when going to the cart and back', async ({ authenticatedPage, cartPage }) => {
    await authenticatedPage.addItemToCart(Products.backpack);
    await authenticatedPage.addItemToCart(Products.tShirt);
    await authenticatedPage.navigateToCart();
    await cartPage.continueShopping();
    expect(await authenticatedPage.getCartBadgeCount()).toBe('2');
  });

  test('should remove an item from the cart page', async ({ authenticatedPage, cartPage }) => {
    await authenticatedPage.addItemToCart(Products.backpack);
    await authenticatedPage.addItemToCart(Products.bikeLight);
    await authenticatedPage.navigateToCart();
    await cartPage.removeItem(Products.backpack);
    expect(await cartPage.getCartItemCount()).toBe(1);
    expect(await cartPage.getItemNames()).toEqual([Products.bikeLight]);
  });

  test('should show an empty cart when every item is removed', async ({ authenticatedPage, cartPage }) => {
    await authenticatedPage.addItemToCart(Products.backpack);
    await authenticatedPage.navigateToCart();
    await cartPage.removeItem(Products.backpack);
    expect(await cartPage.getCartItemCount()).toBe(0);
  });

});

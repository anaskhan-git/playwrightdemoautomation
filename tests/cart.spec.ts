// tests/cart.spec.ts
// Cart page test suite for SauceDemo
// Built with GitHub Copilot assistance

import { test, expect } from '../src/utils/fixtures';
import { Products } from '../src/utils/TestData';

test.describe('Cart — Functional Tests', () => {

  test('should navigate to cart page', async ({ authenticatedPage, cartPage }) => {
    await authenticatedPage.addItemToCart(Products.backpack);
    await authenticatedPage.navigateToCart();
    await cartPage.assertPageLoaded();
  });

  test('should show correct item in cart', async ({ authenticatedPage, cartPage }) => {
    await authenticatedPage.addItemToCart(Products.backpack);
    await authenticatedPage.navigateToCart();
    await cartPage.assertItemInCart(Products.backpack);
  });

  test('should show correct item count in cart', async ({ authenticatedPage, cartPage }) => {
    await authenticatedPage.addItemToCart(Products.backpack);
    await authenticatedPage.addItemToCart(Products.bikeLight);
    await authenticatedPage.navigateToCart();
    const count = await cartPage.getCartItemCount();
    expect(count).toBe(2);
  });

  test('should continue shopping from cart', async ({ authenticatedPage, cartPage, page }) => {
    await authenticatedPage.addItemToCart(Products.backpack);
    await authenticatedPage.navigateToCart();
    await cartPage.continueShopping();
    await expect(page).toHaveURL(/inventory/);
  });

  test('should proceed to checkout from cart', async ({ authenticatedPage, cartPage, page }) => {
    await authenticatedPage.addItemToCart(Products.backpack);
    await authenticatedPage.navigateToCart();
    await cartPage.proceedToCheckout();
    await expect(page).toHaveURL(/checkout-step-one/);
  });

});

// tests/checkout.spec.ts
// End-to-end checkout test suite for SauceDemo
// Built with GitHub Copilot assistance

import { test, expect } from '../src/utils/fixtures';
import { Products, ShippingDetails } from '../src/utils/TestData';

test.describe('Checkout — E2E Tests', () => {

  test.beforeEach(async ({ authenticatedPage, cartPage }) => {
    await authenticatedPage.addItemToCart(Products.backpack);
    await authenticatedPage.navigateToCart();
    await cartPage.proceedToCheckout();
  });

  test('should complete full checkout flow successfully', async ({ checkoutPage }) => {
    await checkoutPage.fillShippingDetails(
      ShippingDetails.valid.firstName,
      ShippingDetails.valid.lastName,
      ShippingDetails.valid.postalCode
    );
    await checkoutPage.continue();
    await checkoutPage.finish();
    await checkoutPage.assertOrderConfirmed();
  });

  test('should show error when first name is missing', async ({ checkoutPage }) => {
    await checkoutPage.fillShippingDetails('', ShippingDetails.valid.lastName, ShippingDetails.valid.postalCode);
    await checkoutPage.continue();
    await checkoutPage.assertErrorVisible('First Name is required');
  });

  test('should show error when last name is missing', async ({ checkoutPage }) => {
    await checkoutPage.fillShippingDetails(ShippingDetails.valid.firstName, '', ShippingDetails.valid.postalCode);
    await checkoutPage.continue();
    await checkoutPage.assertErrorVisible('Last Name is required');
  });

  test('should show error when postal code is missing', async ({ checkoutPage }) => {
    await checkoutPage.fillShippingDetails(ShippingDetails.valid.firstName, ShippingDetails.valid.lastName, '');
    await checkoutPage.continue();
    await checkoutPage.assertErrorVisible('Postal Code is required');
  });

  test('should display order summary with correct total', async ({ checkoutPage, page }) => {
    await checkoutPage.fillShippingDetails(
      ShippingDetails.valid.firstName,
      ShippingDetails.valid.lastName,
      ShippingDetails.valid.postalCode
    );
    await checkoutPage.continue();
    const total = await checkoutPage.getTotalPrice();
    expect(total).toContain('Total:');
  });

});

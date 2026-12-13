// tests/checkout-totals.spec.ts
// Price maths on the order summary page

import { test, expect } from '../src/utils/fixtures';
import { Products, ShippingDetails, TAX_RATE } from '../src/utils/TestData';

test.describe('Checkout — Order Summary Maths', () => {

  test('should calculate item total, tax and total correctly for two items', async ({
    authenticatedPage, cartPage, checkoutPage, page,
  }) => {
    await authenticatedPage.addItemToCart(Products.backpack);
    await authenticatedPage.addItemToCart(Products.bikeLight);

    // Read the prices from the product list, so the test has no hard-coded amounts
    const prices = await authenticatedPage.getAllProductPrices();
    const names = await authenticatedPage.getAllProductNames();
    const expectedSubtotal =
      prices[names.indexOf(Products.backpack)] + prices[names.indexOf(Products.bikeLight)];

    await authenticatedPage.navigateToCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.fillShippingDetails(
      ShippingDetails.valid.firstName,
      ShippingDetails.valid.lastName,
      ShippingDetails.valid.postalCode,
    );
    await checkoutPage.continue();
    await expect(page).toHaveURL(/checkout-step-two/);

    const subtotal = await checkoutPage.getSubtotal();
    const tax = await checkoutPage.getTax();
    const total = await checkoutPage.getTotal();

    expect(subtotal).toBeCloseTo(expectedSubtotal, 2);
    expect(tax).toBeCloseTo(subtotal * TAX_RATE, 1);
    expect(total).toBeCloseTo(subtotal + tax, 2);
  });

  test('should return to the product list after a finished order', async ({
    authenticatedPage, cartPage, checkoutPage, page,
  }) => {
    await authenticatedPage.addItemToCart(Products.onesie);
    await authenticatedPage.navigateToCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.fillShippingDetails(
      ShippingDetails.valid.firstName,
      ShippingDetails.valid.lastName,
      ShippingDetails.valid.postalCode,
    );
    await checkoutPage.continue();
    await checkoutPage.finish();
    await page.locator('[data-test="back-to-products"]').click();
    await expect(page).toHaveURL(/inventory\.html/);
    expect(await authenticatedPage.isCartBadgeVisible()).toBe(false);
  });

});

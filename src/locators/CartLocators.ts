// src/locators/CartLocators.ts
// Locators for the SauceDemo cart page
// Generated with GitHub Copilot assistance

export const CartLocators = {
  pageTitle: '[data-test="title"]',
  cartItem: '[data-test="cart-item"]',
  itemName: '[data-test="inventory-item-name"]',
  itemPrice: '[data-test="inventory-item-price"]',
  removeButton: '[data-test^="remove-"]',
  removeButtonFor: (itemName: string) =>
    `[data-test="remove-${itemName.toLowerCase().replace(/ /g, '-')}"]`,
  continueShoppingButton: '[data-test="continue-shopping"]',
  checkoutButton: '[data-test="checkout"]',
} as const;

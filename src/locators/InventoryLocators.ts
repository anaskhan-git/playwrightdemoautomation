// src/locators/InventoryLocators.ts
// Locators for the SauceDemo inventory/products page
// Generated with GitHub Copilot assistance

export const InventoryLocators = {
  pageTitle: '[data-test="title"]',
  inventoryContainer: '[data-test="inventory-container"]',
  inventoryItem: '[data-test="inventory-item"]',
  itemName: '[data-test="inventory-item-name"]',
  itemPrice: '[data-test="inventory-item-price"]',
  addToCartButton: (itemName: string) =>
    `[data-test="add-to-cart-${itemName.toLowerCase().replace(/ /g, '-')}"]`,
  removeButton: (itemName: string) =>
    `[data-test="remove-${itemName.toLowerCase().replace(/ /g, '-')}"]`,
  cartBadge: '[data-test="shopping-cart-badge"]',
  cartLink: '[data-test="shopping-cart-link"]',
  sortDropdown: '[data-test="product-sort-container"]',
  burgerMenu: '#react-burger-menu-btn',
  logoutLink: '[data-test="logout-sidebar-link"]',
} as const;

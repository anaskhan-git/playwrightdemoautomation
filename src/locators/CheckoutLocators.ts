// src/locators/CheckoutLocators.ts
// Locators for the SauceDemo checkout pages
// Generated with GitHub Copilot assistance

export const CheckoutLocators = {
  firstNameInput: '[data-test="firstName"]',
  lastNameInput: '[data-test="lastName"]',
  postalCodeInput: '[data-test="postalCode"]',
  continueButton: '[data-test="continue"]',
  cancelButton: '[data-test="cancel"]',
  errorMessage: '[data-test="error"]',
  summarySubtotal: '[data-test="subtotal-label"]',
  summaryTax: '[data-test="tax-label"]',
  summaryTotal: '[data-test="total-label"]',
  finishButton: '[data-test="finish"]',
  confirmationHeader: '[data-test="complete-header"]',
  confirmationText: '[data-test="complete-text"]',
  backHomeButton: '[data-test="back-to-products"]',
} as const;

// src/utils/TestData.ts
// Centralised test data for SauceDemo automation
// Generated with GitHub Copilot assistance

export const Users = {
  standard: {
    username: 'standard_user',
    password: 'secret_sauce',
  },
  locked: {
    username: 'locked_out_user',
    password: 'secret_sauce',
  },
  problem: {
    username: 'problem_user',
    password: 'secret_sauce',
  },
  performance: {
    username: 'performance_glitch_user',
    password: 'secret_sauce',
  },
} as const;

export const Products = {
  backpack: 'Sauce Labs Backpack',
  bikeLight: 'Sauce Labs Bike Light',
  boltTShirt: 'Sauce Labs Bolt T-Shirt',
  fleeceJacket: 'Sauce Labs Fleece Jacket',
  onesie: 'Sauce Labs Onesie',
  tShirt: 'Test.allTheThings() T-Shirt (Red)',
} as const;

export const ShippingDetails = {
  valid: {
    firstName: 'Anas',
    lastName: 'Khan',
    postalCode: '440001',
  },
  empty: {
    firstName: '',
    lastName: '',
    postalCode: '',
  },
} as const;

export const ErrorMessages = {
  lockedUser: 'Epic sadface: Sorry, this user has been locked out.',
  invalidCredentials: 'Epic sadface: Username and password do not match any user in this service',
  missingUsername: 'Epic sadface: Username is required',
  missingPassword: 'Epic sadface: Password is required',
  missingFirstName: 'Error: First Name is required',
  missingLastName: 'Error: Last Name is required',
  missingPostalCode: 'Error: Postal Code is required',
  notLoggedIn: /You can only access .* when you are logged in/,
} as const;

export const TAX_RATE = 0.08;

export const ProtectedRoutes = ['/inventory.html', '/cart.html', '/checkout-step-one.html'] as const;

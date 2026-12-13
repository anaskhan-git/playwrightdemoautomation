// tests/login.spec.ts
// Login test suite for SauceDemo
// Built with GitHub Copilot assistance

import { test, expect } from '../src/utils/fixtures';
import { Users, ErrorMessages } from '../src/utils/TestData';

test.describe('Login — Functional Tests', () => {

  test('should display login page correctly', async ({ loginPage }) => {
    await loginPage.assertLoginPageVisible();
  });

  test('should login successfully with valid standard user credentials', async ({ loginPage, page }) => {
    await loginPage.login(Users.standard.username, Users.standard.password);
    await expect(page).toHaveURL(/inventory/);
  });

  test('should show error for locked out user', async ({ loginPage }) => {
    await loginPage.login(Users.locked.username, Users.locked.password);
    await loginPage.assertErrorVisible(ErrorMessages.lockedUser);
  });

  test('should show error for invalid credentials', async ({ loginPage }) => {
    await loginPage.login('invalid_user', 'wrong_password');
    await loginPage.assertErrorVisible('do not match');
  });

  test('should show error when username is missing', async ({ loginPage }) => {
    await loginPage.login('', Users.standard.password);
    await loginPage.assertErrorVisible('Username is required');
  });

  test('should show error when password is missing', async ({ loginPage }) => {
    await loginPage.login(Users.standard.username, '');
    await loginPage.assertErrorVisible('Password is required');
  });

});

// tests/login-users.spec.ts
// Data-driven login check for every accepted SauceDemo user type

import { test, expect } from '../src/utils/fixtures';
import { Users } from '../src/utils/TestData';

const acceptedUsers = [Users.standard, Users.problem, Users.performance];

test.describe('Login — Accepted User Types', () => {

  for (const user of acceptedUsers) {
    test(`should log in as ${user.username}`, async ({ loginPage, page }) => {
      await loginPage.login(user.username, user.password);
      // performance_glitch_user is slow on purpose, so allow extra time
      await expect(page).toHaveURL(/inventory/, { timeout: 15_000 });
    });
  }

  test('should never accept the locked out user', async ({ loginPage, page }) => {
    await loginPage.login(Users.locked.username, Users.locked.password);
    await expect(page).not.toHaveURL(/inventory/);
  });

});

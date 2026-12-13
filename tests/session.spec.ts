// tests/session.spec.ts
// Access control: protected pages must not open without logging in

import { test, expect } from '../src/utils/fixtures';
import { ProtectedRoutes, ErrorMessages } from '../src/utils/TestData';

test.describe('Session — Access Control Tests', () => {

  for (const route of ProtectedRoutes) {
    test(`should redirect to login when opening ${route} without logging in`, async ({ page, loginPage }) => {
      await page.goto(route);
      await expect(page).toHaveURL('/');
      await loginPage.assertLoginPageVisible();
      await expect(page.locator('[data-test="error"]')).toHaveText(ErrorMessages.notLoggedIn);
    });
  }

  test('should block protected pages after logout', async ({ authenticatedPage, page }) => {
    await authenticatedPage.logout();
    await page.goto('/inventory.html');
    await expect(page).toHaveURL('/');
  });

});

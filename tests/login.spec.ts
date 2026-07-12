import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { ProductsPage } from '../pages/products.page';
import { PASSWORD, users } from '../helpers/data';

test.describe('login / logout', () => {
  for (const user of [users.standard, users.problem, users.glitchy]) {
    test(`${user} can log in and out`, async ({ page }) => {
      const login = new LoginPage(page);
      const products = new ProductsPage(page);

      await login.goto();
      await login.login(user, PASSWORD);

      // should land on products page
      await expect(page).toHaveURL(/inventory.html/);
      await expect(products.title).toHaveText('Products');

      await products.logout();
      await expect(login.loginBtn).toBeVisible();
    });
  }

  test('locked out user cannot log in', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(users.lockedOut, PASSWORD);

    await expect(login.error).toBeVisible();
    await expect(login.error).toContainText('locked out');
  });
});

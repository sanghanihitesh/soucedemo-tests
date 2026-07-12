import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { ProductsPage } from '../pages/products.page';
import { CartPage } from '../pages/cart.page';
import { CheckoutPage } from '../pages/checkout.page';
import { PASSWORD, users, randomName, randomZip } from '../helpers/data';

test('checkout with a single item', async ({ page }) => {
  const login = new LoginPage(page);
  const products = new ProductsPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  const item = 'Sauce Labs Backpack';

  await login.goto();
  await login.login(users.standard, PASSWORD);

  await products.addToCart(item);
  await expect(products.cartBadge).toHaveText('1');

  await products.openCart();
  await expect(cart.items).toHaveCount(1);
  await expect(cart.itemNames).toHaveText([item]);

  await cart.checkout();
  await expect(page).toHaveURL(/checkout-step-one/);

  await checkout.fillInfo(randomName(), randomName(), randomZip());
  await expect(page).toHaveURL(/checkout-step-two/);
  await expect(checkout.summaryItemNames).toHaveText([item]);

  await checkout.finish();

  await expect(page).toHaveURL(/checkout-complete/);
  await expect(checkout.completeHeader).toHaveText('Thank you for your order!');
});

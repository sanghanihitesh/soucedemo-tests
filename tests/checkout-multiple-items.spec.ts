import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { ProductsPage } from '../pages/products.page';
import { CartPage } from '../pages/cart.page';
import { CheckoutPage } from '../pages/checkout.page';
import { PASSWORD, users, randomName, randomZip } from '../helpers/data';

test('checkout with multiple items', async ({ page }) => {
  const login = new LoginPage(page);
  const products = new ProductsPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  const items = ['Sauce Labs Backpack', 'Sauce Labs Bike Light', 'Sauce Labs Bolt T-Shirt'];

  await login.goto();
  await login.login(users.standard, PASSWORD);

  for (const item of items) {
    await products.addToCart(item);
  }
  await expect(products.cartBadge).toHaveText(String(items.length));

  await products.openCart();
  await expect(cart.items).toHaveCount(items.length);

  const cartNames = await cart.itemNames.allTextContents();
  expect(cartNames.sort()).toEqual([...items].sort());

  await cart.checkout();
  await checkout.fillInfo(randomName(), randomName(), randomZip());

  const summaryNames = await checkout.summaryItemNames.allTextContents();
  expect(summaryNames.sort()).toEqual([...items].sort());

  await checkout.finish();

  await expect(page).toHaveURL(/checkout-complete/);
  await expect(checkout.completeHeader).toHaveText('Thank you for your order!');
});

import { test } from '@playwright/test';
import { CatalogPage } from '../pages/CatalogPage';
import { CartPage } from '../pages/CartPage';
import { TEST_DATA } from '../data/testData';

test.describe('Add to Cart Page', () => {
  test('should add a product to the cart and verify it on the cart page', async ({ page }) => {
    const catalogPage = new CatalogPage(page);
    const cartPage = new CartPage(page);

    // Step 1: Open the catalog page and select a product
    await catalogPage.goto();
    await catalogPage.openProduct(TEST_DATA.products.greyJacket);

    // Step 2: Add the product to the cart
    await cartPage.addCurrentProductToCart();

    // Step 3: Go to the cart page and confirm the product is shown
    await cartPage.goto();
    await cartPage.expectProductInCart(TEST_DATA.products.greyJacket);
  });

  test('should remove a product from the cart', async ({ page }) => {
    const catalogPage = new CatalogPage(page);
    const cartPage = new CartPage(page);

    // Step 1: Add a product so the cart is not empty
    await catalogPage.goto();
    await catalogPage.openProduct(TEST_DATA.products.noirJacket);
    await cartPage.addCurrentProductToCart();

    // Step 2: Open cart and remove the product
    await cartPage.goto();
    await cartPage.expectProductInCart(TEST_DATA.products.noirJacket);
    await cartPage.removeProduct(TEST_DATA.products.noirJacket);

    // Step 3: Verify the cart is now empty
    await cartPage.expectCartEmpty();
  });
});

import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CatalogPage } from '../pages/CatalogPage';
import { WishlistPage } from '../pages/WishlistPage';
import { TEST_DATA } from '../data/testData';

test.describe('Wishlist Page (Sauce App)', () => {
  test('should open the wishlist page from the navigation menu', async ({ page }) => {
    const wishlistPage = new WishlistPage(page);

    // Step 1: Open home page
    await page.goto('/');

    // Step 2: Click the "Wish list" link in the header
    await wishlistPage.openFromHeader();

    // Step 3: Verify wishlist page opened
    await wishlistPage.expectWishlistPageVisible();
  });

  test('should add a product to wishlist and verify it appears', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const catalogPage = new CatalogPage(page);
    const wishlistPage = new WishlistPage(page);

    // Step 1: Log in first so wishlist saves to the customer account
    await loginPage.goto();
    await loginPage.login(TEST_DATA.validUser.email, TEST_DATA.validUser.password);
    await loginPage.expectLoggedIn();

    // Step 2: Open a product from the catalog
    await catalogPage.goto();
    await catalogPage.openProduct(TEST_DATA.products.greyJacket);

    // Step 3: Add the product to the wishlist using the Sauce app button
    await wishlistPage.addCurrentProductToWishlist();

    // Step 4: Open the wishlist page and verify the product is listed
    await wishlistPage.openFromHeader();
    await wishlistPage.expectProductInWishlist(TEST_DATA.products.greyJacket);
  });
});

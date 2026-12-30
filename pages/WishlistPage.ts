import { Page, expect } from '@playwright/test';

/**
 * Page Object for the Wishlist page (Sauce app on https://sauce-demo.myshopify.com/).
 *
 * NOTE: Because the Sauce Wishlist feature is provided by a Shopify app, its exact
 * button class/ID can change. If a locator below does not match on your live run,
 * run `npx playwright codegen https://sauce-demo.myshopify.com/` to grab the exact selector.
 */
export class WishlistPage {
  constructor(private page: Page) {}

  // Open the Wishlist page using the "Wish list" link in the site navigation
  async openFromHeader() {
    await this.page.getByRole('link', { name: /wish\s?list/i }).first().click();
  }

  // Click the "Add to Wish list" button/link on a product detail page
  async addCurrentProductToWishlist() {
    const wishlistButton = this.page
      .locator(
        [
          'button:has-text("wish list")',
          'button:has-text("wishlist")',
          'a:has-text("wish list")',
          'a:has-text("wishlist")',
          '.wishlist',
          '.swym-button',
        ].join(', ')
      )
      .first();

    await expect(wishlistButton).toBeVisible();
    await wishlistButton.click();
  }

  // Verify the wishlist page opened successfully
  async expectWishlistPageVisible() {
    await expect(this.page).toHaveURL(/wish/i);
  }

  // Verify a product name appears inside the wishlist
  async expectProductInWishlist(productName: string) {
    await expect(this.page.getByText(productName, { exact: false }).first()).toBeVisible();
  }

  // Remove a product from the wishlist (adjust selector if the Sauce app uses a custom icon)
  async removeProductFromWishlist(productName: string) {
    const itemRow = this.page
      .locator('tr, li, .wishlist-item, .grid-item')
      .filter({ hasText: productName })
      .first();

    await itemRow
      .getByRole('button', { name: /remove|delete/i })
      .or(itemRow.getByRole('link', { name: /remove|delete/i }))
      .first()
      .click();
  }
}

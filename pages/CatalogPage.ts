import { Page, expect } from '@playwright/test';

/**
 * Page Object for the Catalog page (/collections/all).
 * Helps navigate the product listing and open individual product pages.
 */
export class CatalogPage {
  constructor(private page: Page) {}

  // Open the Catalog page directly
  async goto() {
    await this.page.goto('/collections/all');
  }

  // Navigate to the Catalog page using the top navigation link
  async openFromHeader() {
    await this.page.goto('/');
    await this.page.getByRole('link', { name: /catalog/i }).first().click();
    await expect(this.page).toHaveURL(/\/collections\/all/);
  }

  // Check that at least one product card/link is visible on the page
  async expectProductsVisible() {
    const productLinks = this.page.locator('a[href*="/products/"]');
    await expect(productLinks.first()).toBeVisible();
  }

  // Find a product by its visible name and open its product detail page
  async openProduct(productName: string) {
    await this.page
      .locator('a[href*="/products/"]')
      .filter({ hasText: productName })
      .first()
      .click();

    await expect(this.page).toHaveURL(/\/products\//);
  }

  // Verify the current product detail page shows the expected product name
  async expectProductDetailVisible(productName: string) {
    await expect(
      this.page.getByRole('heading', { name: new RegExp(productName, 'i') }).first()
    ).toBeVisible();
  }
}

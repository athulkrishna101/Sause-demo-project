import { Page, expect } from '@playwright/test';

/**
 * Page Object for Add to Cart actions and the Cart page (/cart).
 * Covers adding products from a product page and verifying/managing items in the cart.
 */
export class CartPage {
  constructor(private page: Page) {}

  // Click the "Add to Cart" button on the currently opened product detail page
  async addCurrentProductToCart() {
    // Shopify product forms use name="add" inside form[action*="/cart/add"]
    const addToCartButton = this.page
      .locator(
        'form[action*="/cart/add"] [name="add"], form[action*="/cart/add"] button[type="submit"], form[action*="/cart/add"] input[type="submit"]'
      )
      .first();

    await expect(addToCartButton).toBeVisible();
    await addToCartButton.click();
  }

  // Open the Cart page directly
  async goto() {
    await this.page.goto('/cart');
    await expect(this.page).toHaveURL(/\/cart/);
  }

  // Verify a product is listed in the cart
  async expectProductInCart(productName: string) {
    await expect(
      this.page.getByText(productName, { exact: false }).first()
    ).toBeVisible();
  }

  // Change the quantity of the first cart item and update the cart
  async updateFirstItemQuantity(quantity: number) {
    const quantityInput = this.page.locator('input[name="updates[]"]').first();
    await quantityInput.fill(String(quantity));

    const updateButton = this.page.getByRole('button', { name: /update/i }).first();
    if (await updateButton.isVisible()) {
      await updateButton.click();
    } else {
      await quantityInput.press('Enter');
    }
  }

  // Remove a product from the cart by clicking its Remove link/button
  async removeProduct(productName: string) {
    const itemRow = this.page
      .locator('tr, .cart-item, .cart__row, .item')
      .filter({ hasText: productName })
      .first();

    await itemRow
      .locator('a[href*="/cart/change"], button:has-text("Remove"), a:has-text("Remove")')
      .first()
      .click();
  }

  // Verify the cart is empty
  async expectCartEmpty() {
    await expect(
      this.page.getByText(/empty|no items|0 items/i).first()
    ).toBeVisible();
  }
}

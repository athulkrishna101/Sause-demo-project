import { Page, expect } from '@playwright/test';

/**
 * Page Object for the Login page (/account/login).
 * Keeps all login-related actions and assertions in one reusable class.
 */
export class LoginPage {
  constructor(private page: Page) {}

  // Open the store login page directly
  async goto() {
    await this.page.goto('/account/login');
  }

  // Open the login page from the header navigation link
  async openFromHeader() {
    await this.page.goto('/');
    await this.page.getByRole('link', { name: /log in/i }).first().click();
    await expect(this.page).toHaveURL(/\/account\/login/);
  }

  // Fill email and password, then click the Sign In button
  async login(email: string, password: string) {
    // Shopify's standard login input IDs are #CustomerEmail and #CustomerPassword
    await this.page.locator('#CustomerEmail').fill(email);
    await this.page.locator('#CustomerPassword').fill(password);

    // Click the submit button inside the login form
    await this.page
      .locator('#customer_login input[type="submit"], #customer_login button[type="submit"]')
      .first()
      .click();
  }

  // Verify the user is logged in (redirected to /account and Log Out link is visible)
  async expectLoggedIn() {
    await expect(this.page).toHaveURL(/\/account/);
    await expect(
      this.page.locator('a[href="/account/logout"]').first()
    ).toBeVisible();
  }

  // Verify an error message is shown after an invalid login attempt
  async expectLoginError() {
    await expect(this.page.locator('.errors').first()).toBeVisible();
  }

  // Log out of the store
  async logout() {
    await this.page.locator('a[href="/account/logout"]').first().click();
  }
}

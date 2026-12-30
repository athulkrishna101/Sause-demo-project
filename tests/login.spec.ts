import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { TEST_DATA } from '../data/testData';

test.describe('Login Page', () => {
  test('should login successfully with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Step 1: Open the login page
    await loginPage.openFromHeader();

    // Step 2: Enter valid email and password
    await loginPage.login(TEST_DATA.validUser.email, TEST_DATA.validUser.password);

    // Step 3: Verify user is logged in
    await loginPage.expectLoggedIn();
  });

  test('should show an error message with invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Step 1: Go directly to /account/login
    await loginPage.goto();

    // Step 2: Try to sign in with wrong credentials
    await loginPage.login(TEST_DATA.invalidUser.email, TEST_DATA.invalidUser.password);

    // Step 3: Verify Shopify displays an error message
    await loginPage.expectLoginError();
  });
});

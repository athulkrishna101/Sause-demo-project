import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright configuration for the Sauce Demo Shopify store.
 * Docs: https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  // Folder where all test spec files live
  testDir: './tests',

  // Maximum time one test can run (30 seconds)
  timeout: 30_000,

  // Maximum time an expect() assertion waits (10 seconds)
  expect: {
    timeout: 10_000,
  },

  // Run tests one by one to keep cart/wishlist state predictable on the live store
  fullyParallel: false,
  workers: 1,

  // Retry failed tests once on CI, no retries locally
  retries: process.env.CI ? 1 : 0,

  // Show progress in the terminal AND generate a fresh HTML report in "html-report"
  reporter: [
    ['list'],
    ['html', { outputFolder: 'html-report', open: 'never' }],
  ],

  // Shared settings for all tests
  use: {
    // Base URL lets us write page.goto('/') or page.goto('/collections/all')
    baseURL: 'https://sauce-demo.myshopify.com',

    // Run browsers invisibly by default (use "npm run test:headed" to see the browser)
    headless: true,

    // Save helpful debugging artifacts when a test fails
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
  },

  // Run tests in Google Chrome (Chromium)
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});

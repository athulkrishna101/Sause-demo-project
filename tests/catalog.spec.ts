import { test } from '@playwright/test';
import { CatalogPage } from '../pages/CatalogPage';
import { TEST_DATA } from '../data/testData';

test.describe('Catalog Page', () => {
  test('should display products on the catalog page', async ({ page }) => {
    const catalogPage = new CatalogPage(page);

    // Step 1: Navigate to Catalog from the top menu
    await catalogPage.openFromHeader();

    // Step 2: Confirm at least one product is listed
    await catalogPage.expectProductsVisible();
  });

  test('should open a product detail page from catalog', async ({ page }) => {
    const catalogPage = new CatalogPage(page);

    // Step 1: Open the catalog page
    await catalogPage.goto();

    // Step 2: Click on a known product
    await catalogPage.openProduct(TEST_DATA.products.greyJacket);

    // Step 3: Verify the product detail page loaded with the right title
    await catalogPage.expectProductDetailVisible(TEST_DATA.products.greyJacket);
  });
});

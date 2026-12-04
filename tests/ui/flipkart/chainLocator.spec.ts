
import { test, expect } from '../../../fixtures/baseFixtures';
import { ChainLocatorPage } from '../../../pages/flipkart/chainLocatorPage';

test('Chain Locator Testing', { tag: ["@regression"] }, async ({ page }) => {

    const chainPage = new ChainLocatorPage(page);

    await chainPage.searchProduct('iPhone 16');

    // Parent to Child
    const productName = await chainPage.getProductName();

    await expect(productName).toBeVisible();
   // await expect()

    console.log('Parent to Child locator verified');

    // Sibling relationship
    const price = await chainPage.getPriceUsingProductName('iPhone 16');

    await expect(price).toBeVisible();

    console.log('Sibling relationship verified');

    // Add particular product to cart
    await chainPage.addProductToCart('iPhone 16');

    console.log('Product added to cart successfully');

    // Child to Parent
    const parent = await chainPage.getProductParent('iPhone 16');

    await expect(parent).toBeVisible();

    console.log('Child to Parent locator verified');

});

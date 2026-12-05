
import { test, expect } from '../../../../fixtures/baseFixtures';

import productData from '../../../../test-data/flipkart/productIntegrationData.json';

test.describe('Flipkart Integration Testing', () => {

    test('Verify Flipkart products search integration', { tag: ["@regression"] },
        async ({ page, productIntegrationPage }) => {

        // Step 1: Open Flipkart
        await page.goto('https://www.flipkart.com/');

        console.log('Flipkart homepage opened');

        // Step 2: Close login popup if visible
        const closeButton = page.getByRole('button', {
            name: /close/i
        });

        if (await closeButton.isVisible()) {
            await closeButton.click();
            console.log('Login popup closed');
        }

        // Step 3: Search laptop using JSON test data
        await productIntegrationPage.searchProduct(
            productData.searchProducts.laptop
        );

        // Step 4: Verify search results
        await productIntegrationPage.verifySearchResults();

        // Step 5: Final assertion
        await expect(
            productIntegrationPage.productResults.first()
        ).toBeVisible();

        console.log('Product search integration completed');


    });

});


import { Page, Locator, expect } from '@playwright/test';

export class ProductIntegrationPage {

    searchBox: Locator;
    searchButton: Locator;
    productResults: Locator;

    constructor(private page: Page) {
        this.searchBox = this.page.locator(
            'input[name="q"]:not([readonly])'
        );
        this.searchButton = this.page.locator(
            'button[type="submit"]'
        );
        this.productResults = this.page.locator(
            'div[data-id]'
        );
    }

    // Search textbox - selects editable input only
    // Search button and result products are initialized in the constructor.

    // Search product
    async searchProduct(productName: string): Promise<void> {

        // Verify search textbox is visible
        await expect(this.searchBox).toBeVisible();

        // Enter product name
        await this.searchBox.fill(productName);

        console.log(`Product entered: ${productName}`);

        // Press Enter to search
        await this.searchBox.press('Enter');

        console.log('Product searched successfully');

    }

    // Verify search results
    async verifySearchResults(): Promise<void> {

        // Verify first product is visible
        await expect(this.productResults.first())
            .toBeVisible();

        console.log('Search results displayed successfully');

    }

}

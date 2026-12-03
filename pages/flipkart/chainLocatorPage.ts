
import { Page, Locator, expect } from '@playwright/test';

export class ChainLocatorPage {

    page: Page;
    readonly productCard: Locator;

    constructor(page: Page) {

        this.page = page;

        // Flipkart product result links act as the parent product card.
        this.productCard = page.locator('a[href*="/p/"]:visible');
    }

    async searchProduct(productName: string) {
        const searchUrl = new URL('https://www.flipkart.com/search');
        searchUrl.searchParams.set('q', productName);

        await this.page.goto(searchUrl.toString());

        await expect(this.productCard.filter({
            hasText: productName
        }).first()).toBeVisible({ timeout: 20000 });

        console.log('Search submitted:', productName);
    }

    // Parent to Child
    async getProductName() {
        return this.productCard.first();
    }

    // Find product price
    async getProductPrice() {
        return this.productCard.first()
            .getByText(/₹[\d,]+/).first();
    }

    // Find Add to Cart button inside a particular product
    async addProductToCart(productName: string) {
        const product = this.productCard.filter({
            hasText: productName
        }).first();

        await expect(product).toBeVisible({ timeout: 20000 });

        let productPage: Page | null = null;

        try {
            const popupPromise = this.page.waitForEvent('popup', {
                timeout: 5000
            });
            await product.click();
            productPage = await popupPromise;
        } catch {
            productPage = this.page;
        }

        if (productPage !== this.page) {
            this.page = productPage;
        }

        await expect(productPage).toHaveURL(/\/p\//, {
            timeout: 30000
        });

        const addToCartButton = productPage.getByRole('button', {
            name: 'Add to cart',
            exact: true
        }).first();

        if (await addToCartButton.isVisible().catch(() => false)) {
            await addToCartButton.click();
        } else {
            console.log(
                `Add to Cart is unavailable for ${productName} on this listing`
            );
        }
    }

    // Child to Parent
    async getProductParent(productName: string) {
        const product = this.page.getByText(productName, {
            exact: false
        }).filter({ visible: true }).first();

        return product.locator('xpath=..');
    }

    // Sibling relationship through common parent
    async getPriceUsingProductName(productName: string) {
        const product = this.productCard.filter({
            hasText: productName
        }).first();

        return product.getByText(/₹[\d,]+/).first();
    }
}
 
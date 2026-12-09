
import { Page, expect } from '@playwright/test';

export class SearchPage {

  

  page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Product locator
  getProductLink(productName: string) {
    return this.page.locator('a[href*="/p/"]').filter({
      hasText: productName
    }).first();
  }

  // Search product
  async searchProduct(productName: string) {

    console.log('Searching for:', productName);

    const searchUrl = new URL('/search', this.page.url());
    searchUrl.searchParams.set('q', productName);

    await this.page.goto(searchUrl.toString());

    await expect(this.page).toHaveURL(/search/i);

    console.log('Search results loaded');
  }

  // Verify search result
  async verifySearchResult(productName: string) {

    const productLink = this.getProductLink(productName);

    await expect(productLink).toBeVisible({
      timeout: 20000
    });

    console.log(productName, 'search result is visible');
  }

  // Select product
  async selectProduct(productName: string) {

    const productLink = this.getProductLink(productName);

    await expect(productLink).toBeVisible({
      timeout: 20000
    });

    const productUrl = await productLink.getAttribute('href');

    if (!productUrl) {
      throw new Error(`No product URL found for "${productName}"`);
    }

    await this.page.goto(new URL(productUrl, this.page.url()).toString());

    await expect(this.page).toHaveURL(/\/p\//);

    console.log('Product opened successfully');
  }

  // Check product availability
  async isProductAvailable(productName: string) {

    const productLink = this.getProductLink(productName);

    if (await productLink.isVisible().catch(() => false)) {

      console.log(productName, 'product is available');

      return true;
    }

    console.log(productName, 'product is not available');

    return false;
  }
}

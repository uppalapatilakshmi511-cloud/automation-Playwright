
import { Page, expect } from '@playwright/test';

export class SearchPage {

  

  page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Product locator
  getProductLink(productName: string) {
    return this.page.locator('a').filter({
      hasText: productName
    }).first();
  }

  // Search product
  async searchProduct(productName: string) {

    console.log('Searching for:', productName);

    const searchBox = this.page.locator('input[name="q"]:not([readonly])');

    await expect(searchBox).toBeVisible();

    await searchBox.fill(productName);

    await searchBox.press('Enter');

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

    await productLink.click();

    await expect(this.page.locator('h1').first()).toBeVisible({
      timeout: 20000
    });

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

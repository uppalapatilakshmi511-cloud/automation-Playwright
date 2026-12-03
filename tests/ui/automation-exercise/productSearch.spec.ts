
import { test, expect } from '@playwright/test';

import { CommonUtils } from '../../../utils/commonUtils';

test('Verify product search functionality', async ({ page }) => {

    const utils = new CommonUtils();

    // Step 1: Open website
    utils.logStep('Opening Automation Exercise website');

    await page.goto('https://automationexercise.com/');

    await utils.waitForPageLoad(page);

    // Step 2: Verify homepage
    await utils.verifyVisible(
        page.locator('a[href="/products"]').first(),
        'Products link'
    );

    // Step 3: Open products
    await utils.clickElement(
        page.locator('a[href="/products"]').first(),
        'Products link'
    );

    // Step 4: Verify products page
    await expect(page).toHaveURL(/products/);

    // Step 5: Enter product name
    await utils.enterText(
        page.locator('#search_product'),
        'Blue Top',
        'Product Search'
    );

    // Step 6: Click search
    await utils.clickElement(
        page.locator('#submit_search'),
        'Search Button'
    );

    // Step 7: Verify search results
    await utils.verifyVisible(
        page.locator('.productinfo').filter({
            hasText: 'Blue Top'
        }).first(),
        'Blue Top Search Result'
    );

    // Step 8: Screenshot
    await utils.takeScreenshot(
        page,
        'Product_Search_Result'
    );

});

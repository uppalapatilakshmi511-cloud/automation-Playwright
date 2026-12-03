
import { Page, Locator, expect } from '@playwright/test';

export class CommonUtils {

    // 1. Print execution steps
    logStep(message: string) {

        console.log(`STEP: ${message}`);

    }

    // 2. Reusable click method
    async clickElement(
        locator: Locator,
        elementName: string
    ) {

        await expect(locator).toBeVisible();

        await locator.click();

        console.log(`${elementName} clicked successfully`);

    }

    // 3. Reusable text entry method
    async enterText(
        locator: Locator,
        value: string,
        fieldName: string
    ) {

        await expect(locator).toBeVisible();

        await locator.fill(value);

        console.log(`${fieldName} entered successfully`);

    }

    // 4. Verify element visibility
    async verifyVisible(
        locator: Locator,
        elementName: string
    ) {

        await expect(locator).toBeVisible();

        console.log(`${elementName} is visible`);

    }

    // 5. Verify text
    async verifyText(
        locator: Locator,
        expectedText: string
    ) {

        await expect(locator).toContainText(expectedText);

        console.log(`Text verified: ${expectedText}`);

    }

    // 6. Clear input field
    async clearInput(
        locator: Locator,
        fieldName: string
    ) {

        await expect(locator).toBeVisible();

        await locator.clear();

        console.log(`${fieldName} cleared`);

    }

    // 7. Hover over element
    async hoverElement(
        locator: Locator,
        elementName: string
    ) {

        await expect(locator).toBeVisible();

        await locator.hover();

        console.log(`Hovered on ${elementName}`);

    }

    // 8. Select dropdown option
    async selectDropdown(
        locator: Locator,
        value: string,
        dropdownName: string
    ) {

        await expect(locator).toBeVisible();

        await locator.selectOption(value);

        console.log(`${dropdownName} selected: ${value}`);

    }

    // 9. Verify URL
    async verifyURL(
        page: Page,
        expectedURL: RegExp
    ) {

        await expect(page).toHaveURL(expectedURL);

        console.log('URL verified successfully');

    }

    // 10. Take screenshot
    async takeScreenshot(
        page: Page,
        screenshotName: string
    ) {

        await page.screenshot({

            path: `test-results/${screenshotName}.png`,

            fullPage: true

        });

        console.log(`Screenshot captured: ${screenshotName}`);

    }

    // 11. Wait for page loading
    async waitForPageLoad(page: Page) {

        await page.waitForLoadState('domcontentloaded');

        console.log('Page loaded successfully');

    }

    // 12. Verify element count
    async verifyElementCount(
        locator: Locator,
        expectedCount: number,
        elementName: string
    ) {

        await expect(locator).toHaveCount(expectedCount);

        console.log(`${elementName} count verified`);

    }

}

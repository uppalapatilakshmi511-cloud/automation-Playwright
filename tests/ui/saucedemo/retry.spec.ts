
import { test, expect } from '@playwright/test';

test.describe.configure({ retries: 2 });

test('Verify Playwright retry functionality', async ({ page }) => {

    const retryNumber = test.info().retry;
    const maxRetries = 2;

    console.log('================================');
    console.log('Current Retry Number:', retryNumber);
    console.log('Maximum Retries:', maxRetries);
    console.log('================================');

    await page.goto('https://www.saucedemo.com/');

    // Intentionally fail until the final allowed attempt
    if (retryNumber < maxRetries) {

        console.log('Intentionally failing this attempt');

        expect(1).toBe(2);

    } else {

        console.log('Final attempt - test passed');

        await expect(
            page.locator('#login-button')
        ).toBeVisible();

        console.log('Login button is visible');
    }

});

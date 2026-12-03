
import { test } from '@playwright/test';

import { CommonUtils } from '../../../utils/commonUtils';

test('Verify Contact Us form', async ({ page }) => {

    const utils = new CommonUtils();

    // Step 1
    utils.logStep('Opening website');

    await page.goto('https://automationexercise.com/');

    // Step 2
    await utils.clickElement(
        page.getByRole('link', { name: 'Contact us' }),
        'Contact Us'
    );

    // Step 3
    await utils.enterText(
        page.locator('[data-qa="name"]'),
        'Lakshmi',
        'Name'
    );

    // Step 4
    await utils.enterText(
        page.locator('[data-qa="email"]'),
        'lakshmi@example.com',
        'Email'
    );

    // Step 5
    await utils.enterText(
        page.locator('[data-qa="subject"]'),
        'Automation Testing',
        'Subject'
    );

    // Step 6
    await utils.enterText(
        page.locator('[data-qa="message"]'),
        'Testing reusable utility methods',
        'Message'
    );

    // Step 7
    await utils.verifyVisible(
        page.locator('[data-qa="submit-button"]'),
        'Submit Button'
    );

    // Step 8
    await utils.takeScreenshot(
        page,
        'Contact_Us_Form'
    );

});

import { test, expect } from '@playwright/test';

test('jQuery UI dropdown concepts', { tag: ["@regression"] }, async ({ page }) => {

    await page.goto('https://jqueryui.com/selectmenu/');

    // jQuery UI demo is inside an iframe
    const frame = page.frameLocator('iframe.demo-frame');

    // Original HTML select inside iframe
    const originalDropdown = frame.locator('#speed');

    // Visible jQuery UI dropdown button
    const dropdownButton = frame.locator('#speed-button');

    // STEP 1: Open custom dropdown
    await dropdownButton.click();

    console.log('jQuery dropdown opened');

    // STEP 2: Select option by visible text
    await frame.locator('.ui-menu-item-wrapper')
        .getByText('Fast', { exact: true })
        .click();

    console.log('Fast option selected');

    // STEP 3: Verify original select value
    await expect(originalDropdown).toHaveValue('Fast');

    // STEP 4: Verify selected option text
    const selectedText = await originalDropdown
        .locator('option:checked')
        .textContent();

    expect(selectedText).toBe('Fast');

    console.log('Selected text:', selectedText);

    // STEP 5: Open dropdown again
    await dropdownButton.click();

    // STEP 6: Select another option
    await frame.locator('.ui-menu-item-wrapper')
        .getByText('Medium', { exact: true })
        .click();

    await expect(originalDropdown).toHaveValue('Medium');

    console.log('Medium option selected and verified');

    // STEP 7: Keyboard interaction
    await dropdownButton.focus();
    await dropdownButton.press('ArrowDown');
    await dropdownButton.press('Enter');

    console.log('Keyboard selection completed');
});

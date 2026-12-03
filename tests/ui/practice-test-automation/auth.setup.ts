
import { test as setup, expect } from '@playwright/test';

const authFile = 'playwright/.auth/user.json';

setup('Login and save authentication', async ({ page }) => {
    await page.goto('https://practicetestautomation.com/practice-test-login/');
    await page.getByLabel('Username').fill('student');
    await page.getByLabel('Password').fill('Password123');
    await page.locator('#submit').click();

    await expect(page).toHaveURL(/logged-in-successfully/);
    await expect(page.getByText(
        'Congratulations student. You successfully logged in!'
    )).toBeVisible();

    await page.context().storageState({
        path: authFile
    });

    console.log('Authentication saved successfully');

});

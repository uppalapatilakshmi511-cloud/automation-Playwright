
import { Page, expect } from '@playwright/test';

export class LoginPage {

    page: Page;

    mobileNumberInput;
    
    constructor(page: Page) {

        this.page = page;

        // Mobile number locator
        this.mobileNumberInput = this.page.locator('input[type="tel"]');
    }

    // Open Flipkart homepage
    async openHomePage() {

        await this.page.goto('https://www.flipkart.com/');

        console.log('Homepage opened');
    }

    // Click Login button
    async clickLogin() {

        await this.page.getByTitle('Login').click();

        await expect(this.mobileNumberInput).toBeVisible();
    }

    // Enter mobile number
    async fillMobileNumber(mobileNumber: string) {

        await expect(this.mobileNumberInput).toBeVisible();

        await this.mobileNumberInput.fill(mobileNumber);
    }

    // Complete mobile number entry
    async enterMobileNumber(mobileNumber: string) {

        await this.clickLogin();

        await this.fillMobileNumber(mobileNumber);

        await this.page.getByRole('button', {
            name: /continue|request otp/i
        }).click();

        console.log('Mobile number entered successfully');
    }

    // Wait for manual OTP verification to complete in the browser.
    async enterOtpManually() {

        console.log(
            'Complete the OTP verification in the browser'
        );

        await this.page.getByTitle('Login').waitFor({
            state: 'hidden',
            timeout: 0
        });

        console.log('Manual OTP verification completed');
    }

    async closeLoginPopupIfVisible() {
        const closeButton = this.page
            .getByRole('button', { name: 'Close' })
            .or(this.page.locator('button._2KpZ6l._2doB4z'));

        if (await closeButton.isVisible().catch(() => false)) {
            await closeButton.click();
        }
    }
}

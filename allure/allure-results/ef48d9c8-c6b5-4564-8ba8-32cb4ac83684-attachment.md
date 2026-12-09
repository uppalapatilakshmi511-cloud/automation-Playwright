# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui\flipkart\flipkart-endtoend.spec.ts >> Flipkart login and product search >> Search products, add available products and verify cart
- Location: tests\ui\flipkart\flipkart-endtoend.spec.ts:83:3

# Error details

```
Error: locator.waitFor: Target page, context or browser has been closed
Call log:
  - waiting for getByTitle('Login') to be hidden
    21 × locator resolved to visible <a title="Login" class="K05FV0" aria-label="Login" href="/login?ret=/" aria-haspopup="true">…</a>

```

# Test source

```ts
  1  | 
  2  | import { Page, expect } from '@playwright/test';
  3  | 
  4  | export class LoginPage {
  5  | 
  6  |     page: Page;
  7  | 
  8  |     mobileNumberInput;
  9  |     
  10 |     constructor(page: Page) {
  11 | 
  12 |         this.page = page;
  13 | 
  14 |         // Mobile number locator
  15 |         this.mobileNumberInput = this.page.locator('input[type="tel"]');
  16 |     }
  17 | 
  18 |     // Open Flipkart homepage
  19 |     async openHomePage() {
  20 | 
  21 |         await this.page.goto('https://www.flipkart.com/');
  22 | 
  23 |         console.log('Homepage opened');
  24 |     }
  25 | 
  26 |     // Click Login button
  27 |     async clickLogin() {
  28 | 
  29 |         await this.page.getByTitle('Login').click();
  30 | 
  31 |         await expect(this.mobileNumberInput).toBeVisible();
  32 |     }
  33 | 
  34 |     // Enter mobile number
  35 |     async fillMobileNumber(mobileNumber: string) {
  36 | 
  37 |         await expect(this.mobileNumberInput).toBeVisible();
  38 | 
  39 |         await this.mobileNumberInput.fill(mobileNumber);
  40 |     }
  41 | 
  42 |     // Complete mobile number entry
  43 |     async enterMobileNumber(mobileNumber: string) {
  44 | 
  45 |         await this.clickLogin();
  46 | 
  47 |         await this.fillMobileNumber(mobileNumber);
  48 | 
  49 |         await this.page.getByRole('button', {
  50 |             name: /continue|request otp/i
  51 |         }).click();
  52 | 
  53 |         console.log('Mobile number entered successfully');
  54 |     }
  55 | 
  56 |     // Wait for manual OTP verification to complete in the browser.
  57 |     async enterOtpManually() {
  58 | 
  59 |         console.log(
  60 |             'Complete the OTP verification in the browser'
  61 |         );
  62 | 
> 63 |         await this.page.getByTitle('Login').waitFor({
     |                                             ^ Error: locator.waitFor: Target page, context or browser has been closed
  64 |             state: 'hidden',
  65 |             timeout: 0
  66 |         });
  67 | 
  68 |         console.log('Manual OTP verification completed');
  69 |     }
  70 | 
  71 |     async closeLoginPopupIfVisible() {
  72 |         const closeButton = this.page
  73 |             .getByRole('button', { name: 'Close' })
  74 |             .or(this.page.locator('button._2KpZ6l._2doB4z'));
  75 | 
  76 |         if (await closeButton.isVisible().catch(() => false)) {
  77 |             await closeButton.click();
  78 |         }
  79 |     }
  80 | }
  81 | 
```
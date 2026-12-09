# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui\flipkart\flipkart-endtoend.spec.ts >> Flipkart login and product search >> Search products, add available products and verify cart
- Location: tests\ui\flipkart\flipkart-endtoend.spec.ts:83:3

# Error details

```
Error: page.bringToFront: Target page, context or browser has been closed
```

# Test source

```ts
  1   | 
  2   | import { test, expect } from '../../../fixtures/baseFixtures';
  3   | import type { Browser, BrowserContext, Page } from '@playwright/test';
  4   | 
  5   | import { LoginPage } from '../../../pages/flipkart/loginPage';
  6   | import { SearchPage } from '../../../pages/flipkart/searchPage';
  7   | import { AddToCartPage } from '../../../pages/flipkart/addToCartPage';
  8   | import { VerifyProductPage } from '../../../pages/flipkart/verifyProductPage';
  9   | import { FilterPage } from '../../../pages/flipkart/filterPage';
  10  | 
  11  | import { loginData } from '../../../test-data/flipkart/loginData';
  12  | import productData from '../../../test-data/flipkart/productData.json';
  13  | import { deliveryData } from '../../../test-data/flipkart/deliveryData';
  14  | 
  15  | type ProductTestData = {
  16  |   productName: string;
  17  |   expectedProductName?: string;
  18  |   sortOption?: string;
  19  |   networkType?: string;
  20  |   category?: string;
  21  |   displaySize?: string;
  22  |   ram?: string;
  23  |   processor?: string;
  24  |   customerRating?: string;
  25  | };
  26  | 
  27  | test.describe('Flipkart login and product search', () => {
  28  |   //test.setTimeout(300000);
  29  | 
  30  |   let context: BrowserContext;
  31  |   let page: Page;
  32  | 
  33  |   let loginPage: LoginPage;
  34  |   let searchPage: SearchPage;
  35  |   let addToCartPage: AddToCartPage;
  36  |   let verifyProductPage: VerifyProductPage;
  37  |   let filterPage: FilterPage;
  38  | 
  39  |   const mobileNumber = (loginData as {
  40  |     mobileNumber?: string
  41  |   }).mobileNumber;
  42  | 
  43  |   // BEFORE ALL HOOK Function
  44  |   test.beforeAll(
  45  |     'Login once',
  46  |     async ({ browser }: { browser: Browser }) => {
  47  |       test.setTimeout(0);
  48  |       console.log('Starting browser and logging in');
  49  | 
  50  |       context = await browser.newContext();
  51  |       page = await context.newPage();
  52  | 
  53  |       loginPage = new LoginPage(page);
  54  |       searchPage = new SearchPage(page);
  55  |       addToCartPage = new AddToCartPage(page);
  56  |       verifyProductPage = new VerifyProductPage(page);
  57  |       filterPage = new FilterPage(page);
  58  | 
  59  |       await test.step('Login to Flipkart', async () => {
  60  |         await loginPage.openHomePage();
  61  | 
  62  |         if (!mobileNumber) {
  63  |           throw new Error('Please provide mobile number in loginData');
  64  |         }
  65  | 
  66  |         console.log('Entering mobile number');
  67  |         await loginPage.enterMobileNumber(mobileNumber);
  68  | 
  69  |         console.log('Waiting for manual OTP verification');
  70  |         await loginPage.enterOtpManually();
  71  |       });
  72  | 
  73  |       console.log('Login completed successfully');
  74  |     }
  75  |   );
  76  | 
  77  |   // BEFORE EACH HOOK Function
  78  |   test.beforeEach(async () => {
  79  |     console.log('Starting test execution');
  80  | 
  81  |   });
  82  | 
  83  |   test(
  84  |     'Search products, add available products and verify cart', { tag: ["@regression"] },
  85  |     async () => {
  86  |       const cartProductNames: string[] = [];
  87  | 
  88  |       const products = productData.products as ProductTestData[];
  89  | 
  90  |       console.log('Total products to search:', products.length);
  91  | 
  92  |       for (const product of products) {
  93  |         const productName = product.productName;
  94  | 
  95  |         const expectedProductName =
  96  |           product.expectedProductName || product.productName;
  97  | 
  98  |         await test.step(`Search and add ${productName}`, async () => {
  99  |           console.log('Searching product:', productName);
  100 | 
> 101 |           await page.bringToFront();
      |                      ^ Error: page.bringToFront: Target page, context or browser has been closed
  102 | 
  103 |           await searchPage.searchProduct(productName);
  104 | 
  105 |           await searchPage.verifySearchResult(productName);
  106 | 
  107 |           await filterPage.applyProductFilters(product);
  108 | 
  109 |           // Skip laptop product selection and cart verification
  110 |           if (productName.toLowerCase().includes('laptop')) {
  111 |             console.log('Laptop search completed successfully');
  112 |             // console.log('Skipping laptop product selection');
  113 |             // console.log('Skipping laptop Add to Cart');
  114 |             // console.log('Skipping laptop cart verification');
  115 | 
  116 |             // return;
  117 |           }
  118 | 
  119 |           await searchPage.selectProduct(productName);
  120 | 
  121 |           const isOutOfStock =
  122 |             await addToCartPage.isProductOutOfStock();
  123 | 
  124 |           if (isOutOfStock) {
  125 |             console.log(
  126 |               productName,
  127 |               'is Out of Stock. Skipping this product'
  128 |             );
  129 | 
  130 |             await loginPage.openHomePage();
  131 |             return;
  132 |           }
  133 | 
  134 |           await addToCartPage.addProductToCart();
  135 | 
  136 |           await addToCartPage.verifyAddToCartConfirmation();
  137 | 
  138 |           await addToCartPage.enterDeliveryPincode(
  139 |             deliveryData.pincode
  140 |           );
  141 | 
  142 |           // Verify using the expected product title
  143 |           await verifyProductPage.verifyProductInCart(
  144 |             expectedProductName
  145 |           );
  146 | 
  147 |           // Store expected product title for final verification
  148 |           cartProductNames.push(expectedProductName);
  149 | 
  150 |           console.log(
  151 |             'Product added and verified:',
  152 |             expectedProductName
  153 |           );
  154 | 
  155 |           await loginPage.openHomePage();
  156 |         });
  157 |       }
  158 | 
  159 |       await test.step('Verify all available products in cart', async () => {
  160 |         console.log('Starting final cart verification');
  161 | 
  162 |         if (cartProductNames.length > 0) {
  163 |           await addToCartPage.openCart();
  164 | 
  165 |           for (const productName of cartProductNames) {
  166 |             console.log('Final verification:', productName);
  167 | 
  168 |             await verifyProductPage.verifyProductInCart(productName);
  169 |           }
  170 | 
  171 |           expect(cartProductNames.length).toBeGreaterThan(0);
  172 | 
  173 |           console.log(
  174 |             'Successfully verified available products:',
  175 |             cartProductNames
  176 |           );
  177 |         } else {
  178 |           console.log('No available products were added to cart');
  179 |         }
  180 |       });
  181 |     }
  182 |   );
  183 | 
  184 |   // AFTER EACH HOOK Function
  185 |   test.afterEach(async () => {
  186 | 
  187 |     console.log('After Each Hook: Test execution completed');
  188 |   });
  189 | 
  190 |   // AFTER ALL HOOK Function
  191 |   test.afterAll(async () => {
  192 |     console.log('All product verification steps completed');
  193 | 
  194 |     if (context) {
  195 |       console.log('Closing browser context');
  196 |       await context.close();
  197 |     }
  198 | 
  199 |     console.log('Browser closed successfully');
  200 |   });
  201 | });
```
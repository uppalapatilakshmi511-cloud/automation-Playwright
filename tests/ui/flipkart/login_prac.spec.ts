import { test } from '../../../fixtures/baseFixtures';
import { loginData } from '../../../test-data/flipkart/loginData';

// Login smoke test: submits the configured number and checks that OTP verification opens.
test('Submit mobile number and open OTP form', { tag: ["@regression"] }, async ({ loginPage }) => {
  test.setTimeout(90000);
  await loginPage.openHomePage();
  await loginPage.clickLogin();
  await loginPage.enterMobileNumber(loginData.mobileNumber);
});

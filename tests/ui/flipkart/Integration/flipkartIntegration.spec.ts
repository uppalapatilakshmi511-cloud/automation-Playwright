import { test, expect } from '../../../../fixtures/baseFixtures';

// Scenario 6: Search for an invalid product
test('Scenario 6 - Search for invalid product', { tag: ["@regression"] }, async ({ page, loginPage }) => {
  await loginPage.openHomePage();

  const searchBox = page.getByRole('textbox', {
    name: 'Search for Products, Brands'
  });

  await expect(searchBox).toBeVisible();

  await searchBox.fill('xyzproduct987654321');
  await expect(searchBox).toHaveValue('xyzproduct987654321');

  await searchBox.press('Enter');

  await expect(page).toHaveURL(/search/);
});

// Scenario 7: Verify processor search
test('Scenario 7 - Verify processor search', { tag: ["@regression"] }, async ({ page, loginPage, searchProductPage }) => {
  await loginPage.openHomePage();
  await searchProductPage.searchProduct('MacBook Pro M1 Pro');

  // Verify that the results page displays MacBook-related content.
  await expect(
    page.getByText(/MacBook/i)
  ).toBeVisible();
});

// Scenario 8: Verify sorting option
<<<<<<< HEAD
test('Scenario 8 - Verify sorting option', { tag: ["@regression"] }, async ({ page, loginPage, searchProductPage }) => {
  await loginPage.openHomePage();
  await searchProductPage.searchProduct('Laptop');
=======
test('Scenario 8 - Verify sorting option', { tag: ["@regression"] }, async ({ page }) => {
  await page.goto('https://www.flipkart.com/');

  const searchBox = page.getByRole('textbox', {
    name: 'Search for Products, Brands'
  });

  await expect(searchBox).toBeVisible();

  await searchBox.fill('Lenovo Laptop');
  await searchBox.press('Enter');

  await expect(page).toHaveURL(/search/, {
    timeout: 20000
  });
>>>>>>> ef3f6a41fccbefc33f9e11843d35c94dcade464f

  const sortOption = page.getByText(
    /Price.*Low to High/i
  );

  await expect(sortOption).toBeVisible();

  await sortOption.click();
});

// Scenario 9: Verify product filters
test('Scenario 9 - Verify product filters', { tag: ["@regression"] }, async ({ page, loginPage, searchProductPage }) => {
  await loginPage.openHomePage();
  await searchProductPage.searchProduct('iPhone 17 Pro');

  // Verify that the Brand filter is displayed.
  await expect(
    page.getByText('Brand', { exact: true })
  ).toBeVisible();
});

// Scenario 10: Verify cart option
test('Scenario 10 - Verify cart option', { tag: ["@regression"] }, async ({ page, loginPage }) => {
  await loginPage.openHomePage();

  const cart = page.getByText('Cart', {
    exact: true
  });

  await expect(cart).toBeVisible();
  // Scenario 10: Verify cart option
test('Scenario 11 - Verify cart option 2', { tag: ["@regression"] }, async ({ page }) => {
  await page.goto('https://www.flipkart.com/');

  const cart = page.getByText('Cart', {
    exact: true
  }).first();

  await expect(cart).toBeVisible();
});
<<<<<<< HEAD
  
=======
}
);

>>>>>>> ef3f6a41fccbefc33f9e11843d35c94dcade464f

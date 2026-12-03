
import { test as base, expect } from '@playwright/test';

import { ProductIntegrationPage }
    from '../../pages/flipkart/productIntegrationPage';
import { LoginPage } from '../../pages/flipkart/loginPage';
import { SearchPage } from '../../pages/flipkart/searchPage';

type MyFixtures = {
    productIntegrationPage: ProductIntegrationPage;
    loginPage: LoginPage;
    searchProductPage: SearchPage;
};

export const test = base.extend<MyFixtures>({

    productIntegrationPage: async ({ page }, use) => {

        console.log('Creating Product Integration Page fixture');

        const productPage =
            new ProductIntegrationPage(page);

        await use(productPage);

        console.log('Product Integration Page fixture completed');

    },

    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },

    searchProductPage: async ({ page }, use) => {
        await use(new SearchPage(page));
    }

});

export { expect };

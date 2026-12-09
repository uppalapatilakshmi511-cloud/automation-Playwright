
import { test as base, expect } from '@playwright/test';

import { EnvironmentManager } from '../config/environmentManager';
import { APIUtils } from '../utils/apiUtils';
import { ProductIntegrationPage }
    from '../pages/flipkart/productIntegrationPage';
import { AddToCartPage } from '../pages/flipkart/addToCartPage';
import { ChainLocatorPage } from '../pages/flipkart/chainLocatorPage';
import { FilterPage } from '../pages/flipkart/filterPage';
import { LoginPage } from '../pages/flipkart/loginPage';
import { MoreDropdownPage } from '../pages/flipkart/moreDropdownPage';
import { SearchPage } from '../pages/flipkart/searchPage';
import { VerifyProductPage } from '../pages/flipkart/verifyProductPage';

type MyFixtures = {
    api: APIUtils;
    productIntegrationPage: ProductIntegrationPage;
    addToCartPage: AddToCartPage;
    chainLocatorPage: ChainLocatorPage;
    filterPage: FilterPage;
    loginPage: LoginPage;
    moreDropdownPage: MoreDropdownPage;
    searchProductPage: SearchPage;
    verifyProductPage: VerifyProductPage;
};
   
export const test = base.extend<MyFixtures>({

    api: async ({ playwright }, use) => {
        const requestContext = await playwright.request.newContext({
            baseURL: EnvironmentManager.getApiBaseUrl()
        });

        try {
            await use(new APIUtils(requestContext));
        } finally {
            await requestContext.dispose();
        }
    },

    productIntegrationPage: async ({ page }, use) => {

        console.log('Creating Product Integration Page fixture');

        const productPage =
            new ProductIntegrationPage(page);

        await use(productPage);

        console.log('Product Integration Page fixture completed');

    },

    addToCartPage: async ({ page }, use) => {
        await use(new AddToCartPage(page));
    },

    chainLocatorPage: async ({ page }, use) => {
        await use(new ChainLocatorPage(page));
    },

    filterPage: async ({ page }, use) => {
        await use(new FilterPage(page));
    },

    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },

    moreDropdownPage: async ({ page }, use) => {
        await use(new MoreDropdownPage(page));
    },

    searchProductPage: async ({ page }, use) => {
        await use(new SearchPage(page));
    },

    verifyProductPage: async ({ page }, use) => {
        await use(new VerifyProductPage(page));
    }

});

export { expect };

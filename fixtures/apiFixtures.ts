
import { test as base, expect } from '@playwright/test';
import { EnvironmentManager } from '../config/environmentManager';
import { APIUtils } from '../utils/apiUtils';

type APIFixtures = {
    api: APIUtils;
};

export const test = base.extend<APIFixtures>({

    api: async ({ playwright }, use) => {

        const requestContext = await playwright.request.newContext({
            baseURL: EnvironmentManager.getApiBaseUrl()
        });

        try {
            await use(new APIUtils(requestContext));
        } finally {
            await requestContext.dispose();
        }
    }

});

export { expect };

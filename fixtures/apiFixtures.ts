
import { test as base, expect, APIRequestContext } from '@playwright/test';
import { APIUtils } from '../utils/apiUtils';
import dotenv from 'dotenv';

dotenv.config();

type APIFixtures = {
    api: APIUtils;
};

export const test = base.extend<APIFixtures>({

    api: async ({ playwright }, use) => {

        const baseURL = process.env.API_BASE_URL;

        if (!baseURL) {
            throw new Error('API_BASE_URL is missing in .env file');
        }

        console.log('API Base URL:', baseURL);

        // Create API request context with base URL
        const requestContext: APIRequestContext =
            await playwright.request.newContext({
                baseURL: baseURL
            });

        // Pass request context to APIUtils
        const apiUtils = new APIUtils(requestContext);

        await use(apiUtils);

        // Close API request context
        await requestContext.dispose();
    }

});

export { expect };


import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({

    testDir: './tests',

    timeout: 60000,

    expect: {
        timeout: 10000
    },

    fullyParallel: true,

    workers: process.env.CI ? 1 : 3,

    retries: process.env.CI ? 1 : 0,

    reporter: [
        ['list'],
        [
            'allure-playwright',
            {
                resultsDir: 'allure/allure-results',
                detail: true
            }
        ]
    ],

    use: {
        baseURL: process.env.BASE_URL,

        headless: !!process.env.CI,

        screenshot: 'only-on-failure',

        video: 'retain-on-failure',

        trace: 'on-first-retry',

        ...devices['Desktop Chrome']
    },

    projects: [
        {
            name: 'chromium',
            use: {
                ...devices['Desktop Chrome']
            }
        }
    ]

});

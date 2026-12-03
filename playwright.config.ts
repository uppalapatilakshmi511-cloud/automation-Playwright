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

    workers: 3,

    retries: 2,

    reporter: [
        ['list'],
        ['html', { open: 'never' }]
    ],

    use: {
        baseURL: process.env.BASE_URL,
        headless: false,
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
        trace: 'on-first-retry'
    },

    projects: [
        {
            name: 'chromium',
            use: {
                ...devices['Desktop Chrome']
            }
        },
        // {
        //     name: 'firefox',
        //     use: {
        //         ...devices['Desktop Firefox']
        //     }
        // },
        // {
        //     name: 'webkit',
        //     use: {
        //         ...devices['Desktop Safari']
        //     }
        // }
    ]

});
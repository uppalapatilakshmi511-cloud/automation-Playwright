
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import { EnvironmentManager } from './config/environmentManager';

dotenv.config();

export default defineConfig({

    // Test folder
    testDir: './tests',

    // Maximum time for each test
    timeout: 60000,

    // Maximum time for each assertion
    expect: {
        timeout: 10000
    },

    // Parallel execution
    fullyParallel: true,

    // Number of workers
    workers: process.env.CI ? 1 : 3,

    // Retry failed tests
    retries: process.env.CI ? 1 : 0,

    // Test reports
    reporter: [
        ['list'],
        ['html', {
            outputFolder: 'playwright-report',
            open: 'never'
        }]
    ],

    // Common browser settings
    use: {
        baseURL: EnvironmentManager.getOptionalBaseUrl(),

        headless: process.env.CI === 'true',

        screenshot: 'only-on-failure',

        video: 'retain-on-failure',

        trace: 'on-first-retry'
    },

    // Browser projects
    projects: [

        {
            name: 'chromium',
            use: {
                ...devices['Desktop Chrome']
            }
        }

    ]

});

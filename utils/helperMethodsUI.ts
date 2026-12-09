import type { Page } from '@playwright/test';
import { EnvironmentManager } from '../config/environmentManager';

export class Helper {

    constructor(private page: Page) {}

    async openWebsite() {

        await this.page.goto(EnvironmentManager.getBaseUrl());

    }
}
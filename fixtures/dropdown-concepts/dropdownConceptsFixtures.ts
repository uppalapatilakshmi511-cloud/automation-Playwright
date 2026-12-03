import { test as base, expect } from '@playwright/test';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { DropdownConceptsPage } from '../../pages/dropdown-concepts/dropdownConceptsPage';

type DropdownConceptsFixtures = {
  dropdownPage: DropdownConceptsPage;
};

export const test = base.extend<DropdownConceptsFixtures>({
  dropdownPage: async ({ page }, use) => {
    const demoPage = resolve(__dirname, './dropdown-demo.html');
    await page.goto(pathToFileURL(demoPage).href);
    await use(new DropdownConceptsPage(page));
  },
});

export { expect };

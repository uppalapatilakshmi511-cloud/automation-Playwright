import { Locator, Page } from '@playwright/test';

export class DropdownConceptsPage {
  readonly page: Page;
  readonly nativeSelect: Locator;
  readonly customSelect: Locator;
  readonly searchableSelect: Locator;
  readonly dependentCountry: Locator;
  readonly dependentCity: Locator;
  readonly selectedMenuOption: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nativeSelect = page.getByLabel('Native select');
    this.customSelect = page.getByRole('button', {
      name: 'Choose color',
      exact: true,
    });
    this.searchableSelect = page.getByRole('combobox', {
      name: 'Searchable dropdown',
      exact: true,
    });
    this.dependentCountry = page.getByLabel('Country');
    this.dependentCity = page.getByLabel('City');
    this.selectedMenuOption = page.locator('#selected-menu-option');
  }

  async selectNativeOptionByValue(value: string) {
    await this.nativeSelect.selectOption({ value });
  }

  async selectNativeOptionByIndex(index: number) {
    await this.nativeSelect.selectOption({ index });
  }

  async selectNativeOptionByLabel(label: string) {
    await this.nativeSelect.selectOption({ label });
  }

  async selectCustomOption(option: string) {
    await this.customSelect.click();
    await this.page.getByRole('option', {
      name: option,
      exact: true,
    }).click();
  }

  async searchAndSelectOption(query: string, option: string) {
    await this.searchableSelect.fill(query);
    await this.page.getByRole('option', {
      name: option,
      exact: true,
    }).click();
  }

  async selectMultipleOptions(options: readonly string[]) {
    await this.page.getByRole('button', {
      name: 'Choose fruits',
      exact: true,
    }).click();

    for (const option of options) {
      await this.page.getByRole('checkbox', {
        name: option,
        exact: true,
      }).check();
    }
  }

  async selectDependentOptions(country: string, city: string) {
    await this.dependentCountry.selectOption({ label: country });
    await this.dependentCity.selectOption({ label: city });
  }

  async selectHoverMenuOption(trigger: string, option: string) {
    await this.page.getByRole('button', {
      name: trigger,
      exact: true,
    }).hover();

    await this.page.getByRole('menuitem', {
      name: option,
      exact: true,
    }).click();
  }
}

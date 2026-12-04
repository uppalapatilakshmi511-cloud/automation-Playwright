import { dropdownConceptsData } from '../../../test-data/dropdown-concepts/dropdownConceptsData';
import { expect, test } from '../../../fixtures/dropdown-concepts/dropdownConceptsFixtures';

test('Work with native, custom, searchable, and multiple-select dropdowns', { tag: ["@regression","@smoke"] }, async ({
  dropdownPage,
}) => {
  await dropdownPage.selectNativeOptionByValue(
    dropdownConceptsData.nativeSelect
  );
  await expect(dropdownPage.nativeSelect).toHaveValue('canada');

  await dropdownPage.selectNativeOptionByIndex(2);
  await expect(dropdownPage.nativeSelect).toHaveValue('japan');

  await dropdownPage.selectNativeOptionByLabel('Canada');
  await expect(dropdownPage.nativeSelect).toHaveValue('canada');

  await dropdownPage.selectCustomOption( 
    dropdownConceptsData.customSelect
  );
  await expect(dropdownPage.page.getByRole('button', {
    name: dropdownConceptsData.customSelect,
    exact: true,
  })).toBeVisible();

  await dropdownPage.searchAndSelectOption(
    dropdownConceptsData.searchable.query,
    dropdownConceptsData.searchable.option
  );
  await expect(dropdownPage.searchableSelect).toHaveValue(
    dropdownConceptsData.searchable.option
  );

  await dropdownPage.selectMultipleOptions(
    dropdownConceptsData.multiSelect
  );
  for (const option of dropdownConceptsData.multiSelect) {
    await expect(dropdownPage.page.getByRole('checkbox', {
      name: option,
      exact: true,
    })).toBeChecked();
  }
});

test('Work with dependent dropdowns and a hover navigation menu', { tag: ["@regression"] }, async ({
  dropdownPage,
}) => {
  await dropdownPage.selectDependentOptions(
    dropdownConceptsData.dependent.parent,
    dropdownConceptsData.dependent.child
  );
  await expect(dropdownPage.dependentCity).toHaveValue(
    dropdownConceptsData.dependent.child
  );

  await dropdownPage.selectHoverMenuOption(
    dropdownConceptsData.hoverMenu.trigger,
    dropdownConceptsData.hoverMenu.option
  );
  await expect(dropdownPage.selectedMenuOption).toHaveText(
    dropdownConceptsData.hoverMenu.option  
  );
});

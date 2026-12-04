import { test } from '@playwright/test';
import { getColumnValues } from '../../../utils/getColumnValues';
import { loginColumnData } from '../../../test-data/examples/loginColumnData';

test('Get column values from login data', { tag: ["@regression"] }, async () => {

  console.log('Get column values test started');

  // Get all mobile numbers from login data
  const mobileNumbers = getColumnValues(
    loginColumnData,
    'mobileNumber'
  );

  console.log('Mobile number column:', mobileNumbers);

  // Print each mobile number
  for (const mobileNumber of mobileNumbers) {
    console.log('Mobile number:', mobileNumber);
  }

  console.log('Get column values test completed');

});
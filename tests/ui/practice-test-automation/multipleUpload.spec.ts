import { test, expect } from '@playwright/test';
import path from 'path';

test('Upload multiple files', { tag: ["@regression"] }, async ({ page }) => {

    console.log('Multiple file upload test started');

    // Step 1: Open website
    await page.goto('https://playwrightlab.github.io/');

    // Step 2: Locate multiple file input
    const fileInput = page.getByTestId('multi-file-input');

    // Step 3: Create absolute file paths
    const uploadsDirectory = path.resolve(__dirname, '../../../test-data/shared/uploads');
    const file1 = path.join(uploadsDirectory, 'sample1.txt');
    const file2 = path.join(uploadsDirectory, 'sample2.txt');
    const file3 = path.join(uploadsDirectory, 'LakshmiUppalapati_resume1.pdf');

    // Step 4: Select multiple files
    await fileInput.setInputFiles([file1, file2, file3]);

    console.log('3 files selected successfully');

    // Step 5: Verify selected file count
    const uploadedFiles = await fileInput.evaluate(
        input => (input as any).files?.length ?? 0
    );

    expect(uploadedFiles).toBe(3);

    console.log('Verified 3 files selected');

    // Step 6: Click Upload button
    await page.getByTestId('multi-upload-btn').click();

    console.log('Multiple file upload submitted');

});

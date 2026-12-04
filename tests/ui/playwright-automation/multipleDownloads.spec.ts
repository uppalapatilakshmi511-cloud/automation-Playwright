
import { test, expect } from '@playwright/test';
import path from 'path';
import fs from 'fs';

test('Download multiple files', { tag: ["@regression"] }, async ({ page }) => {
    const downloadFolder = path.resolve('downloads');
    await fs.promises.mkdir(downloadFolder, { recursive: true });

    await page.goto('https://www.playwrightautomation.com/practice.html');

    const downloadLinks = page.locator('a[download]');
    const totalFiles = await downloadLinks.count();
    expect(totalFiles).toBeGreaterThan(0);

    for (let i = 0; i < totalFiles; i++) {
        const downloadPromise = page.waitForEvent('download');
        await downloadLinks.nth(i).click();
        const download = await downloadPromise;
        const fileName = download.suggestedFilename();
        const filePath = path.join(downloadFolder, fileName);
        await download.saveAs(filePath);

        await expect(fs.existsSync(filePath)).toBeTruthy();
        const fileStats = await fs.promises.stat(filePath);
        await expect(fileStats.size).toBeGreaterThan(0);

        console.log(`Downloaded: ${fileName}`);
    }

    console.log(`${totalFiles} files downloaded successfully`);
});


const fs = require('fs');
const { execSync } = require('child_process');

// Get Indian date and time
const date = new Date();

const indianDate = date.toLocaleString('en-GB', {
    timeZone: 'Asia/Kolkata'
});

const formattedDate = indianDate
    .replace(',', '')
    .replace(/\//g, '-')
    .replace(/:/g, '-')
    .replace(' ', '_');

// Create report folder
const reportFolder = `allure-reports/${formattedDate}`;

fs.mkdirSync(reportFolder, { recursive: true });

// Generate Allure report
execSync(`npx allure generate allure-results --clean -o "${reportFolder}"`, {
    stdio: 'inherit'
});

console.log('Allure report generated:', reportFolder);

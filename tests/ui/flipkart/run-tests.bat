@echo off

cd /d D:\playwright_automation

call npm install

call npx playwright test

pause
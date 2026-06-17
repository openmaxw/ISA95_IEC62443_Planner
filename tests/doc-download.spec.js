import { test, expect } from '@playwright/test';
const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';

test('app and design markdown download buttons work', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.click('.nav-item[data-page="tool-cases"]');
  await page.click('#load-case-mes');

  await page.click('.nav-item[data-page="output-app"]');
  const appDownload = page.waitForEvent('download');
  await page.click('#download-app-md');
  const appFile = await appDownload;
  expect(appFile.suggestedFilename()).toContain('应用概要');

  await page.click('.nav-item[data-page="output-design-md"]');
  const designDownload = page.waitForEvent('download');
  await page.click('#download-design-md');
  const designFile = await designDownload;
  expect(designFile.suggestedFilename()).toContain('设计概要');
});

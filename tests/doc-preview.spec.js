import { test, expect } from '@playwright/test';
const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';

test('app and design pages show formatted previews in right panel', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.click('.nav-item[data-page="tool-cases"]');
  await page.click('#load-case-mes');
  await page.click('.nav-item[data-page="output-app"]');
  await expect(page.locator('#output-app-preview h1')).toContainText('客户应用概要');
  const appRect = await page.locator('#page-output-app').boundingBox();
  expect(appRect.x).toBeGreaterThan(300);
  await expect(page.locator('#download-app-md')).toBeVisible();
  await page.click('.nav-item[data-page="output-design-md"]');
  await expect(page.locator('#output-design-preview h1')).toContainText('设计概要');
  await expect(page.locator('#download-design-md')).toBeVisible();
});

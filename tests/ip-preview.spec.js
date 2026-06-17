import { test, expect } from '@playwright/test';
const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';

test('ip plan page shows table preview in right panel', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.click('.nav-item[data-page="tool-cases"]');
  await page.click('#load-case-mes');
  await page.click('.nav-item[data-page="output-ip"]');
  await expect(page.locator('#output-ip-preview h2')).toContainText('IP规划表');
  await expect(page.locator('#output-ip-preview table')).toBeVisible();
  await expect(page.locator('#download-ip-md')).toBeVisible();
  const rect = await page.locator('#page-output-ip').boundingBox();
  expect(rect.x).toBeGreaterThan(300);
});

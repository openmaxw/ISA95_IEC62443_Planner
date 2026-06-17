import { test, expect } from '@playwright/test';
const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';

test('navigation switches pages in right panel', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.click('.nav-item[data-page="tool-cases"]');
  await expect(page.locator('#page-tool-cases')).toHaveClass(/active/);
  await expect(page.locator('.nav-item[data-page="tool-cases"]')).toHaveClass(/active/);
  const caseRect = await page.locator('#page-tool-cases').boundingBox();
  expect(caseRect.x).toBeGreaterThan(300);

  await page.click('.nav-item[data-page="tool-project-data"]');
  await expect(page.locator('#page-tool-project-data')).toHaveClass(/active/);
  const storageRect = await page.locator('#page-tool-project-data').boundingBox();
  expect(storageRect.x).toBeGreaterThan(300);

  await page.click('.nav-item[data-page="output-app"]');
  await expect(page.locator('#page-output-app')).toHaveClass(/active/);
  const appRect = await page.locator('#page-output-app').boundingBox();
  expect(appRect.x).toBeGreaterThan(300);
});

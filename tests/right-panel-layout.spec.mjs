import { test, expect } from '@playwright/test';
const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';

test('doc and ip previews stay in right panel layout', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.click('.nav-item[data-page="tool-cases"]');
  await page.click('#load-case-mes');

  const sidebarBox = await page.locator('.sidebar').boundingBox();
  const mainBox = await page.locator('main.content').boundingBox();
  expect(mainBox.x).toBeGreaterThan(sidebarBox.x + sidebarBox.width - 5);

  await page.click('.nav-item[data-page="output-app"]');
  await expect(page.locator('#output-app-preview h1')).toContainText('客户应用概要');
  const appBox = await page.locator('#page-output-app').boundingBox();
  expect(appBox.x).toBeGreaterThan(300);
  expect(appBox.x).toBeGreaterThanOrEqual(mainBox.x - 2);

  await page.click('.nav-item[data-page="output-design-md"]');
  await expect(page.locator('#output-design-preview h1')).toContainText('设计概要');
  const designBox = await page.locator('#page-output-design-md').boundingBox();
  expect(designBox.x).toBeGreaterThan(300);
  expect(designBox.x).toBeGreaterThanOrEqual(mainBox.x - 2);

  await page.click('.nav-item[data-page="output-ip"]');
  await expect(page.locator('#output-ip-preview table')).toBeVisible();
  const ipBox = await page.locator('#page-output-ip').boundingBox();
  expect(ipBox.x).toBeGreaterThan(300);
  expect(ipBox.x).toBeGreaterThanOrEqual(mainBox.x - 2);
});

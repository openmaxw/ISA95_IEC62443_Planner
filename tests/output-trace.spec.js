import { test, expect } from '@playwright/test';
const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';

test('output trace appears in right panel and updates with case data', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.click('.nav-item[data-page="output-app"]');
  await expect(page.locator('#output-app-trace')).toBeVisible();
  const rectBefore = await page.locator('#page-output-app').boundingBox();
  expect(rectBefore.x).toBeGreaterThan(300);
  await page.click('.nav-item[data-page="tool-cases"]');
  await page.click('#load-case-mes');
  await page.click('.nav-item[data-page="output-design-md"]');
  await expect(page.locator('#output-design-trace')).toContainText('设计原则');
  await expect(page.locator('#output-design-trace')).toContainText('VLAN 110');
});

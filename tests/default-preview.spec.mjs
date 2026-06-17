import { test, expect } from '@playwright/test';
const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';

test('default app/design/ip pages show non-empty preview before loading case', async ({ page }) => {
  await page.goto(BASE_URL);

  await page.click('.nav-item[data-page="output-app"]');
  await expect(page.locator('#output-app-preview')).toContainText('客户应用概要');

  await page.click('.nav-item[data-page="output-design-md"]');
  await expect(page.locator('#output-design-preview')).toContainText('设计概要');

  await page.click('.nav-item[data-page="output-ip"]');
  await expect(page.locator('#output-ip-preview')).toContainText('IP规划表');
});

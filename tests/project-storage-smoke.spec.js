import { test, expect } from '@playwright/test';
const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';

test('project data page visible', async ({ page }) => {
  page.on('pageerror', (e) => console.log('PAGEERROR', e.message));
  await page.goto(BASE_URL);
  await page.click('.nav-item[data-page="tool-project-data"]');
  await expect(page.locator('#page-tool-project-data')).toBeVisible();
  await expect(page.locator('#project-storage-name')).toBeVisible();
});

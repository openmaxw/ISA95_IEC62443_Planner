import { test, expect } from '@playwright/test';
const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';

test('project data actions visible and usable', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.fill('#project-field-name', '浏览器检查项目');
  await page.click('.nav-item[data-page="tool-project-data"]');
  await expect(page.locator('#project-storage-name')).toBeVisible();
  await expect(page.locator('#project-save-btn')).toBeVisible();
  await expect(page.locator('#project-export-btn')).toBeVisible();
  await page.click('#project-save-btn');
  await expect(page.locator('#project-storage-status')).toContainText('已保存项目');
  await expect(page.locator('#project-storage-select')).not.toContainText('暂无已保存项目');
});

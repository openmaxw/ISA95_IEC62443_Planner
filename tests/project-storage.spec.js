import { test, expect } from '@playwright/test';
const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';

test('save and load project locally', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.fill('#project-field-name', '自动化保存测试项目');
  await page.fill('#project-field-customer', '测试客户');
  await page.click('.nav-item[data-page="tool-project-data"]');
  await page.fill('#project-storage-name', '自动化保存测试项目');
  await page.click('#project-save-btn');
  await expect(page.locator('#project-storage-status')).toContainText('已保存项目');
  await page.click('.nav-item[data-page="project"]');
  await page.fill('#project-field-name', '已被修改');
  await page.click('.nav-item[data-page="tool-project-data"]');
  await page.selectOption('#project-storage-select', { index: 0 });
  await page.click('#project-load-btn');
  await page.click('.nav-item[data-page="project"]');
  await expect(page.locator('#project-field-name')).toHaveValue('自动化保存测试项目');
});

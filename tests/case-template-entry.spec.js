import { test, expect } from '@playwright/test';
const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';

test('case page works as template entry in right panel', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.click('.nav-item[data-page="tool-cases"]');
  const rect = await page.locator('#page-tool-cases').boundingBox();
  expect(rect.x).toBeGreaterThan(300);
  await expect(page.locator('#use-case-mes')).toBeVisible();
  await page.click('#use-case-mes');
  await page.click('.nav-item[data-page="project"]');
  await expect(page.locator('#project-field-name')).toHaveValue(/模板副本/);
  await page.click('.nav-item[data-page="tool-project-data"]');
  await expect(page.locator('#project-storage-status')).toContainText('已基于 MES系统 模板创建当前项目');
});

import { test, expect } from '@playwright/test';

const BASE_URL = 'http://127.0.0.1:4173';

test('new entry matches prototype shell and core flow', async ({ page }) => {
  await page.goto(BASE_URL);

  await expect(page.locator('#page-home')).toBeVisible();
  await expect(page.locator('.nav-title').nth(0)).toContainText('原始信息');
  await expect(page.locator('.nav-title').nth(1)).toContainText('设计推导');
  await expect(page.locator('.nav-title').nth(2)).toContainText('成果输出');
  await expect(page.locator('.nav-title').nth(3)).toContainText('辅助工具');

  await page.click('.nav-item[data-page="project"]');
  await expect(page.locator('#page-project')).toBeVisible();
  await page.fill('#project-field-name', '包装车间网络升级');
  await page.fill('#project-field-customer', '某制造客户');
  await page.selectOption('#project-field-industry', '食品饮料');
  await page.selectOption('#project-field-scope', '单车间');
  await page.selectOption('#project-field-goal', '改造');

  await page.click('.nav-item[data-page="overview"]');
  await page.fill('#overview-field-name', '一厂区包装车间');

  await page.click('.nav-item[data-page="assets"]');
  await page.fill('#asset-field-name', 'PLC-01');
  await page.selectOption('#asset-field-type', 'PLC');

  await page.click('.nav-item[data-page="scene"]');
  await page.fill('#scene-field-name', '包装线控制');

  await page.click('.nav-item[data-page="output-app"]');
  await expect(page.locator('#output-app-text')).toContainText('包装车间网络升级');
  await expect(page.locator('#output-app-text')).toContainText('某制造客户');
});

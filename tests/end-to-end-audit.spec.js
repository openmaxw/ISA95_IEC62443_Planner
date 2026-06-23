import { test, expect } from '@playwright/test';

const BASE_URL = 'http://127.0.0.1:4173';

test('end to end audit flow works across input design output and persistence', async ({ page }) => {
  const errors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (error) => {
    errors.push(error.message);
  });

  await page.goto(BASE_URL);

  await page.click('.nav-item[data-page="project"]');
  await page.fill('#project-field-name', '审计项目');
  await page.fill('#project-field-customer', '审计客户');

  await page.click('.nav-item[data-page="overview"]');
  await page.fill('#overview-field-name', '审计范围');

  await page.click('.nav-item[data-page="assets"]');
  await page.fill('#asset-field-name', 'PLC-A');

  await page.click('.nav-item[data-page="security-design"]');
  await page.fill('#zone-field-name', '控制区A');

  await page.click('.nav-item[data-page="network-design"]');
  await page.fill('#topology-field-object', '主干网络A');

  await page.click('.nav-item[data-page="engineering-design"]');
  await page.selectOption('#access-field-object', { index: 0 });

  await page.click('.nav-item[data-page="output-app"]');
  await expect(page.locator('#output-app-preview')).toContainText('审计项目');

  await page.click('.nav-item[data-page="output-topo"]');
  await expect(page.locator('#output-topo-text')).toHaveValue(/控制区A/);

  await page.evaluate(() => window.__REFactorStore?.setActivePage('tool-project-data'));
  await expect(page.locator('#page-tool-project-data')).toBeVisible();
  await page.click('#project-save-btn');
  await expect(page.locator('#project-storage-status')).toContainText('已保存项目');

  expect(errors).toEqual([]);
});

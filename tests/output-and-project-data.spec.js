import { test, expect } from '@playwright/test';

const BASE_URL = 'http://127.0.0.1:4173';

test('case load, output rendering, save/load/export work together', async ({ page }) => {
  await page.goto(BASE_URL);

  await page.click('.nav-item[data-page="tool-cases"]');
  await page.click('#load-case-mes');
  await page.click('.nav-item[data-page="output-app"]');
  await expect(page.locator('#output-app-preview')).toContainText('白色家电工厂 MES 集成网络规划');
  await page.click('.nav-item[data-page="output-design-md"]');
  await expect(page.locator('#output-design-preview')).toContainText('工业防火墙');
  await page.click('.nav-item[data-page="output-topo"]');
  await expect(page.locator('#output-topo-text')).toContainText('信息处理区');
  await page.click('.nav-item[data-page="output-ip"]');
  await expect(page.locator('#output-ip-preview')).toContainText('10.10.10.0/24');

  await page.click('.nav-item[data-page="tool-project-data"]');
  await page.fill('#project-storage-name', 'MES案例回归');
  await page.click('#project-save-btn');
  await expect(page.locator('#project-storage-status')).toContainText('已保存项目');

  await page.click('.nav-item[data-page="project"]');
  await page.fill('#project-field-name', '临时改动项目');
  await page.click('.nav-item[data-page="tool-project-data"]');
  await page.selectOption('#project-storage-select', 'MES案例回归');
  await page.click('#project-load-btn');
  await expect(page.locator('#project-storage-status')).toContainText('已加载项目');
  await page.click('.nav-item[data-page="project"]');
  await expect(page.locator('#project-field-name')).toHaveValue('白色家电工厂 MES 集成网络规划');

  await page.click('.nav-item[data-page="tool-project-data"]');
  await page.click('#project-export-btn');
  const exported = await page.evaluate(() => window.__lastExportedProjectJson);
  expect(exported).toContain('白色家电工厂 MES 集成网络规划');
});

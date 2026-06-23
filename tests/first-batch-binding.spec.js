import { test, expect } from '@playwright/test';

const BASE_URL = 'http://127.0.0.1:4173';

async function openPage(page, pageKey, pageId) {
  await page.click(`.nav-item[data-page="${pageKey}"]`);
  await expect(page.locator(`#${pageId}`)).toBeVisible();
}

test('first batch pages support default/add/edit/delete/select flow', async ({ page }) => {
  await page.goto(BASE_URL);

  await openPage(page, 'project', 'page-project');
  await expect(page.locator('#project-summary-body tr')).toHaveCount(1);
  await page.fill('#project-field-name', '项目A');
  await page.fill('#project-field-customer', '客户A');
  await expect(page.locator('#project-summary-body tr').first()).toContainText('项目A');
  await expect(page.locator('#project-summary-body tr').first()).toContainText('客户A');
  await page.click('#project-add-btn');
  await expect(page.locator('#project-summary-body tr')).toHaveCount(2);
  await page.fill('#project-field-name', '项目B');
  await expect(page.locator('#project-summary-body tr').nth(1)).toContainText('项目B');
  await page.evaluate(() => window.__setFirstBatchSelection?.('project', 0));
  await expect(page.locator('#project-field-name')).toHaveValue('项目A');
  await page.evaluate(() => window.__deleteFirstBatchRecord?.('project', 1));
  await expect(page.locator('#project-summary-body tr')).toHaveCount(1);

  await openPage(page, 'overview', 'page-overview');
  await expect(page.locator('#overview-summary-body tr')).toHaveCount(1);
  await page.fill('#overview-field-name', '主厂房');
  await page.fill('#overview-field-space', '南北向布置');
  await expect(page.locator('#overview-summary-body tr').first()).toContainText('主厂房');
  await page.click('#overview-add-btn');
  await expect(page.locator('#overview-summary-body tr')).toHaveCount(2);
  await page.fill('#overview-field-name', '辅楼');
  await expect(page.locator('#overview-summary-body tr').nth(1)).toContainText('辅楼');

  await openPage(page, 'scene', 'page-scene');
  await expect(page.locator('#scene-summary-body tr')).toHaveCount(1);
  await page.fill('#scene-field-name', '包装控制');
  await page.selectOption('#scene-field-source', { index: 0 });
  await page.selectOption('#scene-field-target', { index: 0 });
  await expect(page.locator('#scene-summary-body tr').first()).toContainText('包装控制');
  await page.click('#scene-add-btn');
  await expect(page.locator('#scene-summary-body tr')).toHaveCount(2);
  await page.fill('#scene-field-name', '追溯上传');
  await expect(page.locator('#scene-summary-body tr').nth(1)).toContainText('追溯上传');

  await openPage(page, 'assets', 'page-assets');
  await expect(page.locator('#asset-summary-body tr')).toHaveCount(1);
  await page.fill('#asset-field-name', 'PLC-01');
  await page.fill('#asset-field-system', '灌装线');
  await expect(page.locator('#asset-summary-body tr').first()).toContainText('PLC-01');
  await page.click('#asset-add-btn');
  await expect(page.locator('#asset-summary-body tr')).toHaveCount(2);
  await page.fill('#asset-field-name', 'SCADA-01');
  await expect(page.locator('#asset-summary-body tr').nth(1)).toContainText('SCADA-01');
  await page.evaluate(() => window.__setFirstBatchSelection?.('assets', 0));
  await expect(page.locator('#asset-field-name')).toHaveValue('PLC-01');
  await page.evaluate(() => window.__deleteFirstBatchRecord?.('assets', 1));
  await expect(page.locator('#asset-summary-body tr')).toHaveCount(1);
});

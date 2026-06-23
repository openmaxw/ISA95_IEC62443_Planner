import { test, expect } from '@playwright/test';

const BASE_URL = 'http://127.0.0.1:4173';

async function openNetworkDesign(page) {
  await page.click('.nav-item[data-page="network-design"]');
  await expect(page.locator('#page-network-design')).toBeVisible();
}

async function switchTab(page, tabId) {
  await page.click(`.inner-tab[data-tab="${tabId}"]`);
  await expect(page.locator(`#${tabId}`)).toHaveClass(/active/);
}

test('network remaining tabs support default/add/edit/delete/select flow', async ({ page }) => {
  await page.goto(BASE_URL);
  await openNetworkDesign(page);

  await switchTab(page, 'network-performance-tab');
  await expect(page.locator('#performance-summary-body tr')).toHaveCount(1);
  await page.fill('#performance-field-object', '控制网络');
  await page.fill('#performance-field-bandwidth', '主干千兆');
  await expect(page.locator('#performance-summary-body tr').first()).toContainText('控制网络');
  await page.click('#performance-add-btn');
  await expect(page.locator('#performance-summary-body tr')).toHaveCount(2);
  await page.evaluate(() => window.__setFourthUpperSelection?.('performance', 0));
  await expect(page.locator('#performance-field-object')).toHaveValue('控制网络');

  await switchTab(page, 'network-stability-tab');
  await expect(page.locator('#stability-summary-body tr')).toHaveCount(1);
  await page.fill('#stability-field-object', '车间控制主干');
  await page.fill('#stability-field-risk', '单点故障');
  await expect(page.locator('#stability-summary-body tr').first()).toContainText('车间控制主干');

  await switchTab(page, 'network-redundancy-tab');
  await expect(page.locator('#redundancy-summary-body tr')).toHaveCount(1);
  await page.fill('#redundancy-field-object', '核心链路');
  await page.fill('#redundancy-field-mode', '双上联');
  await expect(page.locator('#redundancy-summary-body tr').first()).toContainText('核心链路');
  await page.click('#redundancy-add-btn');
  await expect(page.locator('#redundancy-summary-body tr')).toHaveCount(2);
  await page.evaluate(() => window.__deleteFourthUpperRecord?.('redundancy', 1));
  await expect(page.locator('#redundancy-summary-body tr')).toHaveCount(1);
});

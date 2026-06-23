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

test('fourth batch upper tabs support default/add/edit/delete/select flow', async ({ page }) => {
  await page.goto(BASE_URL);
  await openNetworkDesign(page);

  await switchTab(page, 'network-topology-tab');
  await expect(page.locator('#topology-summary-body tr')).toHaveCount(1);
  await page.fill('#topology-field-object', '全厂主干');
  await expect(page.locator('#topology-summary-body tr').first()).toContainText('全厂主干');
  await page.click('#topology-add-btn');
  await expect(page.locator('#topology-summary-body tr')).toHaveCount(2);
  await page.fill('#topology-field-object', '包装线主干');
  await expect(page.locator('#topology-summary-body tr').nth(1)).toContainText('包装线主干');
  await page.evaluate(() => window.__deleteFourthUpperRecord?.('topology', 1));
  await expect(page.locator('#topology-summary-body tr')).toHaveCount(1);

  await switchTab(page, 'network-layer-tab');
  await expect(page.locator('#layer-summary-body tr')).toHaveCount(1);
  await page.fill('#layer-field-object', '车间汇聚');
  await expect(page.locator('#layer-summary-body tr').first()).toContainText('车间汇聚');
  await page.click('#layer-add-btn');
  await expect(page.locator('#layer-summary-body tr')).toHaveCount(2);
  await page.fill('#layer-field-object', '产线接入');
  await expect(page.locator('#layer-summary-body tr').nth(1)).toContainText('产线接入');

  await switchTab(page, 'network-seg-tab');
  await expect(page.locator('#seg-summary-body tr')).toHaveCount(1);
  await page.fill('#seg-field-object', '监控区');
  await page.fill('#seg-field-range', '10.10.20.0/24');
  await expect(page.locator('#seg-summary-body tr').first()).toContainText('监控区');
  await page.click('#seg-add-btn');
  await expect(page.locator('#seg-summary-body tr')).toHaveCount(2);
  await page.fill('#seg-field-object', '控制区');
  await expect(page.locator('#seg-summary-body tr').nth(1)).toContainText('控制区');
  await page.evaluate(() => window.__deleteFourthUpperRecord?.('seg', 1));
  await expect(page.locator('#seg-summary-body tr')).toHaveCount(1);
});

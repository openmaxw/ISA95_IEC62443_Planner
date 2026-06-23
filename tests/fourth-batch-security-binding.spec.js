import { test, expect } from '@playwright/test';

const BASE_URL = 'http://127.0.0.1:4173';

async function openSecurityDesign(page) {
  await page.click('.nav-item[data-page="security-design"]');
  await expect(page.locator('#page-security-design')).toBeVisible();
}

async function switchTab(page, tabId) {
  await page.click(`.inner-tab[data-tab="${tabId}"]`);
  await expect(page.locator(`#${tabId}`)).toHaveClass(/active/);
}

test('fourth batch security tabs support default/add/edit/delete/select flow', async ({ page }) => {
  await page.goto(BASE_URL);
  await openSecurityDesign(page);

  await switchTab(page, 'security-zone-tab');
  await expect(page.locator('#zone-summary-body tr')).toHaveCount(1);
  await page.fill('#zone-field-name', '控制区');
  await expect(page.locator('#zone-summary-body tr').first()).toContainText('控制区');
  await page.click('#zone-add-btn');
  await expect(page.locator('#zone-summary-body tr')).toHaveCount(2);
  await page.fill('#zone-field-name', '监控区');
  await expect(page.locator('#zone-summary-body tr').nth(1)).toContainText('监控区');
  await page.evaluate(() => window.__deleteFourthSecurityRecord?.('zone', 1));
  await expect(page.locator('#zone-summary-body tr')).toHaveCount(1);

  await switchTab(page, 'security-conduit-tab');
  await expect(page.locator('#conduit-summary-body tr')).toHaveCount(1);
  await page.selectOption('#conduit-field-source', { index: 0 });
  await page.selectOption('#conduit-field-target', { index: 0 });
  await page.selectOption('#conduit-field-scene', { index: 0 });
  await expect(page.locator('#conduit-summary-body tr').first()).toContainText('控制区');
  await page.click('#conduit-add-btn');
  await expect(page.locator('#conduit-summary-body tr')).toHaveCount(2);
  await page.evaluate(() => window.__deleteFourthSecurityRecord?.('conduit', 1));
  await expect(page.locator('#conduit-summary-body tr')).toHaveCount(1);

  await switchTab(page, 'security-interconnect-tab');
  await expect(page.locator('#interconnect-summary-body tr')).toHaveCount(1);
  await page.fill('#interconnect-field-structure', '经工业防火墙互联');
  await expect(page.locator('#interconnect-summary-body tr').first()).toContainText('经工业防火墙互联');
  await page.click('#interconnect-add-btn');
  await expect(page.locator('#interconnect-summary-body tr')).toHaveCount(2);
  await page.fill('#interconnect-field-structure', '三层交换互联');
  await expect(page.locator('#interconnect-summary-body tr').nth(1)).toContainText('三层交换互联');
});

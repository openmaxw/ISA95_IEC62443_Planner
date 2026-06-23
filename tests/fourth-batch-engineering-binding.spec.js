import { test, expect } from '@playwright/test';

const BASE_URL = 'http://127.0.0.1:4173';

async function openEngineering(page) {
  await page.click('.nav-item[data-page="engineering-design"]');
  await expect(page.locator('#page-engineering-design')).toBeVisible();
}

async function switchTab(page, tabId) {
  await page.click(`.inner-tab[data-tab="${tabId}"]`);
  await expect(page.locator(`#${tabId}`)).toHaveClass(/active/);
}

test('fourth batch engineering tabs support default/add/edit/delete/select flow', async ({ page }) => {
  await page.goto(BASE_URL);
  await openEngineering(page);

  await switchTab(page, 'engineering-access-tab');
  await expect(page.locator('#access-summary-body tr')).toHaveCount(1);
  await page.selectOption('#access-field-object', { index: 0 });
  await page.fill('#access-field-limit', '漫游约束');
  await expect(page.locator('#access-summary-body tr').first()).toContainText('漫游约束');
  await page.click('#access-add-btn');
  await expect(page.locator('#access-summary-body tr')).toHaveCount(2);
  await page.locator('#access-summary-body tr').first().click();
  await expect(page.locator('#access-field-limit')).toHaveValue('漫游约束');
  await page.evaluate(() => window.__deleteFourthEngineeringRecord?.('access', 1));
  await expect(page.locator('#access-summary-body tr')).toHaveCount(1);

  await switchTab(page, 'engineering-selection-tab');
  await expect(page.locator('#selection-summary-body tr')).toHaveCount(1);
  await page.selectOption('#selection-field-object', { index: 0 });
  await page.fill('#selection-field-result', '8口工业交换机');
  await expect(page.locator('#selection-summary-body tr').first()).toContainText('8口工业交换机');
  await page.locator('#selection-summary-body tr').first().click();
  await expect(page.locator('#selection-field-result')).toHaveValue('8口工业交换机');

  await switchTab(page, 'engineering-deployment-tab');
  await expect(page.locator('#deployment-summary-body tr')).toHaveCount(1);
  await page.selectOption('#deployment-field-object', { index: 0 });
  await page.fill('#deployment-field-install', 'DIN导轨');
  await expect(page.locator('#deployment-summary-body tr').first()).toContainText('DIN导轨');
  await page.locator('#deployment-summary-body tr').first().click();
  await expect(page.locator('#deployment-field-install')).toHaveValue('DIN导轨');

  await switchTab(page, 'engineering-link-tab');
  await expect(page.locator('#link-summary-body tr')).toHaveCount(1);
  await page.selectOption('#link-field-source', { index: 0 });
  await page.selectOption('#link-field-target', { index: 0 });
  await page.fill('#link-field-medium', '千兆光纤');
  await expect(page.locator('#link-field-medium')).toHaveValue('千兆光纤');
  await page.click('#link-add-btn');
  await expect(page.locator('#link-summary-body tr')).toHaveCount(2);
  await page.locator('#link-summary-body tr').first().click();
  await expect(page.locator('#link-field-medium')).toHaveValue('千兆光纤');
});

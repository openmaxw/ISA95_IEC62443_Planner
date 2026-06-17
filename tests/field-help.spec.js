import { test, expect } from '@playwright/test';
const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';

test('field help tips are visible in right panel editors', async ({ page }) => {
  await page.goto(BASE_URL);
  await expect(page.locator('#project-field-delivery').locator('..').locator('.field-help')).toContainText('交付');
  await page.click('.nav-item[data-page="network-design"]');
  await page.click('.inner-tab[data-tab="network-seg-tab"]');
  await expect(page.locator('#seg-field-id').locator('..').locator('.field-help')).toContainText('VLAN 与子网');
  const rect = await page.locator('#page-network-design').boundingBox();
  expect(rect.x).toBeGreaterThan(300);
});

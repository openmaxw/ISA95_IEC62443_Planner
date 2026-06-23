import { test, expect } from '@playwright/test';

const BASE_URL = 'http://127.0.0.1:4173';

test('delay perf and planning rules support formal interactions', async ({ page }) => {
  await page.goto(BASE_URL);

  await page.click('.nav-item[data-page="tool-delay"]');
  await expect(page.locator('#page-tool-delay')).toBeVisible();
  await expect(page.locator('#delay-summary-body tr')).toHaveCount(1);
  await page.fill('#delay-field-name', '控制主链路');
  await page.fill('#delay-field-length', '120m');
  await expect(page.locator('#delay-summary-body tr').first()).toContainText('控制主链路');
  await page.click('#delay-add-btn');
  await expect(page.locator('#delay-summary-body tr')).toHaveCount(2);
  await page.locator('#delay-summary-body tr').first().click();
  await expect(page.locator('#delay-field-name')).toHaveValue('控制主链路');
  await page.evaluate(() => window.__deleteFifthToolRecord?.('delay', 1));
  await expect(page.locator('#delay-summary-body tr')).toHaveCount(1);

  await page.click('.nav-item[data-page="tool-performance"]');
  await expect(page.locator('#page-tool-performance')).toBeVisible();
  await expect(page.locator('#perf-summary-body tr')).toHaveCount(1);
  await page.fill('#perf-field-object', '控制区上联');
  await page.fill('#perf-field-result', '建议预留上联容量');
  await expect(page.locator('#perf-summary-body tr').first()).toContainText('控制区上联');
  await page.locator('#perf-summary-body tr').first().click();
  await expect(page.locator('#perf-field-result')).toHaveValue('建议预留上联容量');

  await page.click('.nav-item[data-page="tool-planning-rules"]');
  await expect(page.locator('#page-tool-planning-rules')).toBeVisible();
  await expect(page.locator('#planning-rule-summary-body tr')).toHaveCount(1);
  await page.fill('#planning-rule-field-name', '骨干优先星型');
  await page.fill('#planning-rule-field-recommend', '优先采用星型汇聚');
  await expect(page.locator('#planning-rule-summary-body tr').first()).toContainText('骨干优先星型');
  await page.click('#planning-rule-add-btn');
  await expect(page.locator('#planning-rule-summary-body tr')).toHaveCount(2);
  await page.locator('#planning-rule-summary-body tr').first().click();
  await expect(page.locator('#planning-rule-field-name')).toHaveValue('骨干优先星型');
});

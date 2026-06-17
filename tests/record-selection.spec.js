import { test, expect } from '@playwright/test';

const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';

test('scene list rows can be selected and editor follows', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.click('.nav-item[data-page="tool-cases"]');
  await page.click('#load-case-mes');
  await page.click('.nav-item[data-page="scene"]');

  const rows = page.locator('#scene-summary-body tr.selectable-row');
  await expect(rows).toHaveCount(3);

  await rows.nth(1).click();
  await expect(rows.nth(1)).toHaveClass(/active/);
  await expect(page.locator('#scene-field-name')).toHaveValue('SCADA采集PLC');

  await rows.nth(2).click();
  await expect(rows.nth(2)).toHaveClass(/active/);
  await expect(page.locator('#scene-field-name')).toHaveValue('历史库汇总');
});

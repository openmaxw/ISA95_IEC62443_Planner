import { test, expect } from '@playwright/test';
const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';

test('gap summary shows missing fields before case load and clears after case load', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.click('.nav-item[data-page="tool-check"]');
  await expect(page.locator('#gap-summary-body')).toContainText('项目名称');
  await page.click('.nav-item[data-page="tool-cases"]');
  await page.click('#load-case-mes');
  await page.click('.nav-item[data-page="tool-check"]');
  await expect(page.locator('#gap-summary-body')).toContainText('当前关键字段已满足四类成果输出的最小闭环要求');
});

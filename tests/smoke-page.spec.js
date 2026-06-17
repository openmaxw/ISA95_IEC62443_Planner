import { test, expect } from '@playwright/test';
const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';

test('tool cases page visible', async ({ page }) => {
  page.on('pageerror', (e) => console.log('PAGEERROR', e.message));
  await page.goto(BASE_URL);
  await page.click('.nav-item[data-page="tool-cases"]');
  await expect(page.locator('#page-tool-cases')).toBeVisible();
  await expect(page.locator('#load-case-mes')).toBeVisible();
});

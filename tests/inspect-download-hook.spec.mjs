import { test, expect } from '@playwright/test';
const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';

test('download handlers are bound', async ({ page }) => {
  await page.goto(BASE_URL);
  const result = await page.evaluate(() => ({
    hasFn: typeof window.downloadMarkdown,
    appBtn: !!document.getElementById('download-app-md'),
    designBtn: !!document.getElementById('download-design-md'),
    ipBtn: !!document.getElementById('download-ip-md')
  }));
  expect(result.hasFn).toBe('function');
  expect(result.appBtn).toBeTruthy();
  expect(result.designBtn).toBeTruthy();
  expect(result.ipBtn).toBeTruthy();
});

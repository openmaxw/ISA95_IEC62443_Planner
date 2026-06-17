import { test, expect } from '@playwright/test';
const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';

test('download buttons exist after script init', async ({ page }) => {
  await page.goto(BASE_URL);
  const info = await page.evaluate(() => ({
    app: !!document.getElementById('download-app-md'),
    design: !!document.getElementById('download-design-md'),
    ip: !!document.getElementById('download-ip-md'),
    fn: typeof downloadMarkdown
  }));
  expect(info.app).toBeTruthy();
  expect(info.design).toBeTruthy();
  expect(info.ip).toBeTruthy();
  expect(info.fn).toBe('function');
});

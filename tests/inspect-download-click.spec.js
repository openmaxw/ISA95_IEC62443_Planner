import { test } from '@playwright/test';
const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';

test('inspect markdown button click side effects', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.click('.nav-item[data-page="tool-cases"]');
  await page.click('#load-case-mes');
  await page.click('.nav-item[data-page="output-app"]');
  const info = await page.evaluate(() => ({
    hasBtn: !!document.getElementById('download-app-md'),
    hasHandler: typeof document.getElementById('download-app-md')?.onclick,
  }));
  console.log(JSON.stringify(info));
});

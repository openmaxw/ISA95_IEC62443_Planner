import { test } from '@playwright/test';
const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';

test('inspect ip preview dom', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.click('.nav-item[data-page="tool-cases"]');
  await page.click('#load-case-mes');
  await page.click('.nav-item[data-page="output-ip"]');
  const html = await page.evaluate(() => document.querySelector('#page-output-ip')?.innerHTML?.slice(0, 2500) || '');
  console.log(html);
});

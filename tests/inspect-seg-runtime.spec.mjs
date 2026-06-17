import { test } from '@playwright/test';
const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';

test('inspect runtime segRecords and ip row', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.click('.nav-item[data-page="output-ip"]');
  const data = await page.evaluate(() => ({
    segRecords: window.eval('segRecords'),
    rows: Array.from(document.querySelectorAll('#output-ip-preview tbody tr')).map(tr => Array.from(tr.querySelectorAll('td')).map(td => td.textContent))
  }));
  console.log(JSON.stringify(data, null, 2));
});

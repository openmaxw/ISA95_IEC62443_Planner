import { test } from '@playwright/test';
const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';

test('inspect seg field help dom', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.click('.nav-item[data-page="network-design"]');
  await page.click('.inner-tab[data-tab="network-seg-tab"]');
  const html = await page.evaluate(() => {
    const el = document.querySelector('#seg-field-id');
    return el?.closest('td')?.innerHTML || 'NOT_FOUND';
  });
  console.log(html);
});

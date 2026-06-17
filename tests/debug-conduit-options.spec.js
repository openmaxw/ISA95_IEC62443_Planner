import { test } from '@playwright/test';
const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';

test('print conduit options', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.click('.nav-item[data-page="security-design"]');
  await page.click('.inner-tab[data-tab="security-conduit-tab"]');
  for (const selector of ['#conduit-field-purpose', '#conduit-field-medium', '#conduit-field-direction', '#conduit-field-control', '#conduit-field-delay', '#conduit-field-criticality']) {
    const values = await page.$eval(selector, (el) => Array.from(el.options || []).map((o) => o.value || o.textContent || ''));
    console.log(selector, JSON.stringify(values));
  }
});

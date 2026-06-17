import { test } from '@playwright/test';
const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';

test('print security editors dom', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.click('.nav-item[data-page="security-design"]');
  const dom = await page.evaluate(() => {
    const zoneEditor = document.querySelector('[data-editor-for="security-zone-tab"]');
    const conduitEditor = document.querySelector('[data-editor-for="security-conduit-tab"]');
    const ids = (root) => root ? Array.from(root.querySelectorAll('input, select, textarea')).map((el) => el.id).filter(Boolean) : [];
    return { zone: ids(zoneEditor), conduit: ids(conduitEditor) };
  });
  console.log(JSON.stringify(dom));
});

import { test } from '@playwright/test';
const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';
test('print network tabs', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.click('.nav-item[data-page="network-design"]');
  const tabs = await page.evaluate(() => {
    const pageNode = document.querySelector('#page-network-design');
    return Array.from(pageNode.querySelectorAll('.inner-tab')).map((node) => ({ text: node.textContent?.trim(), dataTab: node.getAttribute('data-tab') }));
  });
  console.log(JSON.stringify(tabs));
});

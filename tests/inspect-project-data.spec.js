import { test } from '@playwright/test';
const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';

test('inspect project data page', async ({ page }) => {
  page.on('pageerror', (e) => console.log('PAGEERROR', e.message));
  await page.goto(BASE_URL);
  await page.click('.nav-item[data-page="tool-project-data"]');
  const state = await page.evaluate(() => {
    const node = document.querySelector('#page-tool-project-data');
    return {
      className: node?.className,
      display: node ? getComputedStyle(node).display : null,
      html: node?.innerHTML?.slice(0, 2000) || ''
    };
  });
  console.log(JSON.stringify(state, null, 2));
});

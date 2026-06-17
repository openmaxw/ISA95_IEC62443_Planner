import { test } from '@playwright/test';
const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';

test('inspect case visibility details', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.click('.nav-item[data-page="tool-cases"]');
  const info = await page.evaluate(() => {
    const pageNode = document.querySelector('#page-tool-cases');
    return {
      className: pageNode?.className,
      display: pageNode ? getComputedStyle(pageNode).display : null,
      visibility: pageNode ? getComputedStyle(pageNode).visibility : null,
      offsetWidth: pageNode?.offsetWidth,
      offsetHeight: pageNode?.offsetHeight,
      outerHTML: pageNode?.outerHTML?.slice(0, 1000)
    };
  });
  console.log(JSON.stringify(info, null, 2));
});

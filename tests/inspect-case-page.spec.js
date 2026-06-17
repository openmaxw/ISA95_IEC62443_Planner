import { test } from '@playwright/test';
const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';

test('inspect case page placement', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.click('.nav-item[data-page="tool-cases"]');
  const info = await page.evaluate(() => {
    const pageNode = document.querySelector('#page-tool-cases');
    const btn = document.querySelector('#load-case-mes');
    return {
      pageRect: pageNode?.getBoundingClientRect(),
      pageParent: pageNode?.parentElement?.tagName,
      pageParentClass: pageNode?.parentElement?.className,
      btnRect: btn?.getBoundingClientRect(),
      btnVisible: btn ? getComputedStyle(btn).display !== 'none' && getComputedStyle(btn).visibility !== 'hidden' : false,
      snippet: pageNode?.innerHTML?.slice(0, 1500) || ''
    };
  });
  console.log(JSON.stringify(info, null, 2));
});

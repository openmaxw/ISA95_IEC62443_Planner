import { test } from '@playwright/test';
const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';

test('inspect layout placement of project data page', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.click('.nav-item[data-page="tool-project-data"]');
  const info = await page.evaluate(() => {
    const pageNode = document.querySelector('#page-tool-project-data');
    const container = pageNode?.parentElement;
    const main = document.querySelector('main.content');
    const shell = document.querySelector('.app-shell');
    return {
      pageClass: pageNode?.className,
      pageRect: pageNode?.getBoundingClientRect(),
      parentTag: container?.tagName,
      parentClass: container?.className,
      mainRect: main?.getBoundingClientRect(),
      shellRect: shell?.getBoundingClientRect(),
      bodyScrollWidth: document.body.scrollWidth,
      bodyClientWidth: document.body.clientWidth,
      contentSnippet: container?.outerHTML?.slice(0, 1200) || ''
    };
  });
  console.log(JSON.stringify(info, null, 2));
});

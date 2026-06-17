import { test } from '@playwright/test';
const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';

test('showPage works directly', async ({ page }) => {
  await page.goto(BASE_URL);
  const result = await page.evaluate(() => {
    if (typeof showPage !== 'function') return { exists: false };
    const nav = document.querySelector('.nav-item[data-page="tool-cases"]');
    showPage('tool-cases', nav);
    return {
      exists: true,
      activeNav: document.querySelector('.nav-item.active')?.getAttribute('data-page'),
      activePages: Array.from(document.querySelectorAll('.page.active')).map((n) => n.id),
      toolCasesClass: document.querySelector('#page-tool-cases')?.className,
      rect: document.querySelector('#page-tool-cases')?.getBoundingClientRect()
    };
  });
  console.log(JSON.stringify(result, null, 2));
});

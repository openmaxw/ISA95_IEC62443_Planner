import { test } from '@playwright/test';
const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';

test('inspect nav click state', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.click('.nav-item[data-page="tool-cases"]');
  const state = await page.evaluate(() => ({
    activeNav: document.querySelector('.nav-item.active')?.getAttribute('data-page'),
    activePages: Array.from(document.querySelectorAll('.page.active')).map((n) => n.id),
    toolCasesClass: document.querySelector('#page-tool-cases')?.className,
    projectClass: document.querySelector('#page-project')?.className
  }));
  console.log(JSON.stringify(state, null, 2));
});

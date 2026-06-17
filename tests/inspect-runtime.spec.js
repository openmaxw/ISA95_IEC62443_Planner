import { test } from '@playwright/test';
const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';

test('inspect runtime and globals', async ({ page }) => {
  page.on('pageerror', (e) => console.log('PAGEERROR', e.message));
  await page.goto(BASE_URL);
  const info = await page.evaluate(() => ({
    hasShowPage: typeof window.showPage,
    navCount: document.querySelectorAll('.nav-item').length,
    firstNav: document.querySelector('.nav-item')?.getAttribute('data-page')
  }));
  console.log(JSON.stringify(info, null, 2));
});

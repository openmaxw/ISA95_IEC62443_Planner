import { test } from '@playwright/test';
const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';

test('inspect live app preview before and after case load', async ({ page }) => {
  await page.goto(BASE_URL);
  const initial = await page.evaluate(() => {
    const preview = document.getElementById('output-app-preview');
    const text = document.getElementById('output-app-text');
    return {
      previewHtml: preview?.innerHTML || '',
      previewText: preview?.textContent || '',
      previewHeight: getComputedStyle(preview).height,
      previewMinHeight: getComputedStyle(preview).minHeight,
      textLen: text?.value?.length || 0,
      activePage: document.querySelector('.page.active')?.id || ''
    };
  });
  console.log('INITIAL', JSON.stringify(initial, null, 2));

  await page.click('.nav-item[data-page="tool-cases"]');
  await page.click('#load-case-mes');
  await page.click('.nav-item[data-page="output-app"]');

  const after = await page.evaluate(() => {
    const preview = document.getElementById('output-app-preview');
    const text = document.getElementById('output-app-text');
    const rect = preview?.getBoundingClientRect();
    return {
      previewHtml: preview?.innerHTML || '',
      previewText: preview?.textContent || '',
      previewHeight: getComputedStyle(preview).height,
      previewMinHeight: getComputedStyle(preview).minHeight,
      rect,
      textLen: text?.value?.length || 0,
      activePage: document.querySelector('.page.active')?.id || ''
    };
  });
  console.log('AFTER', JSON.stringify(after, null, 2));
});

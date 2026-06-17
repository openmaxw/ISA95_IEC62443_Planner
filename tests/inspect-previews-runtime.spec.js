import { test } from '@playwright/test';
const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';

test('inspect preview runtime state', async ({ page }) => {
  page.on('pageerror', (e) => console.log('PAGEERROR', e.message));
  await page.goto(BASE_URL);
  await page.click('.nav-item[data-page="tool-cases"]');
  await page.click('#load-case-mes');
  await page.click('.nav-item[data-page="output-app"]');
  const app = await page.evaluate(() => ({
    textLen: document.getElementById('output-app-text')?.value?.length || 0,
    previewHtml: document.getElementById('output-app-preview')?.innerHTML || '',
    hasRender: typeof window.renderDocPreviews,
  }));
  console.log('APP', JSON.stringify(app, null, 2));
  await page.click('.nav-item[data-page="output-ip"]');
  const ip = await page.evaluate(() => ({
    textLen: document.getElementById('output-ip-text')?.value?.length || 0,
    previewHtml: document.getElementById('output-ip-preview')?.innerHTML || '',
    hasRenderIp: typeof window.renderIpTablePreview,
  }));
  console.log('IP', JSON.stringify(ip, null, 2));
});

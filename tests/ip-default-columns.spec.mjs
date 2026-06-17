import { test, expect } from '@playwright/test';
const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';

test('default ip preview columns align with first row data', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.click('.nav-item[data-page="output-ip"]');
  const headers = await page.locator('#output-ip-preview th').allTextContents();
  expect(headers[0]).toContain('区域名称');
  expect(headers[1]).toContain('网络层级');
  const firstRow = await page.locator('#output-ip-preview tbody tr').first().locator('td').allTextContents();
  expect(firstRow[0]).toContain('控制区');
  expect(firstRow[1]).toContain('核心 / 汇聚 / 接入');
  expect(firstRow[2]).toContain('VLAN 130');
});

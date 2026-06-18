import { test, expect } from '@playwright/test';
import path from 'path';

test('home page and shortcut buttons work', async ({ page }) => {
  const fileUrl = 'file://' + path.resolve('prototype/工业网络规划与设计系统.html');
  await page.goto(fileUrl);

  await page.click('.nav-item[data-page="home"]');
  await expect(page.locator('#page-home')).toHaveClass(/active/);
  await expect(page.locator('.nav-item[data-page="home"]')).toHaveClass(/active/);

  await page.click('#go-tool-cases');
  await expect(page.locator('#page-tool-cases')).toHaveClass(/active/);

  await page.click('.nav-item[data-page="home"]');
  await page.click('#go-tool-project-data');
  await expect(page.locator('#page-tool-project-data')).toHaveClass(/active/);
});

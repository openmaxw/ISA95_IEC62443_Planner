import { test, expect } from '@playwright/test';

const BASE_URL = 'http://127.0.0.1:4173';

test('output and project data pages have no console errors', async ({ page }) => {
  const errors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (error) => {
    errors.push(error.message);
  });

  await page.goto(BASE_URL);
  await page.click('.nav-item[data-page="output-app"]');
  await expect(page.locator('#page-output-app')).toBeVisible();
  await page.click('.nav-item[data-page="output-design-md"]');
  await expect(page.locator('#page-output-design-md')).toBeVisible();
  await page.click('.nav-item[data-page="output-topo"]');
  await expect(page.locator('#page-output-topo')).toBeVisible();
  await page.click('.nav-item[data-page="output-ip"]');
  await expect(page.locator('#page-output-ip')).toBeVisible();
  await page.evaluate(() => window.__REFactorStore?.setActivePage('tool-project-data'));
  await expect(page.locator('#page-tool-project-data')).toBeVisible();

  expect(errors).toEqual([]);
});

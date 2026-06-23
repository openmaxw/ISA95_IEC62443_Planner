import { test, expect } from '@playwright/test';

const BASE_URL = 'http://127.0.0.1:4173';

test('engineering design page tabs have no console errors', async ({ page }) => {
  const errors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (error) => {
    errors.push(error.message);
  });

  await page.goto(BASE_URL);
  await page.click('.nav-item[data-page="engineering-design"]');
  await expect(page.locator('#page-engineering-design')).toBeVisible();

  for (const tabId of ['engineering-access-tab', 'engineering-selection-tab', 'engineering-deployment-tab', 'engineering-link-tab']) {
    await page.click(`.inner-tab[data-tab="${tabId}"]`);
    await expect(page.locator(`#${tabId}`)).toHaveClass(/active/);
  }

  expect(errors).toEqual([]);
});

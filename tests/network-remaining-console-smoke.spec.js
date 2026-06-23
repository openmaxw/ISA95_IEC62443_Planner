import { test, expect } from '@playwright/test';

const BASE_URL = 'http://127.0.0.1:4173';

test('network remaining tabs have no console errors', async ({ page }) => {
  const errors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (error) => {
    errors.push(error.message);
  });

  await page.goto(BASE_URL);
  await page.click('.nav-item[data-page="network-design"]');
  await expect(page.locator('#page-network-design')).toBeVisible();

  for (const tabId of ['network-performance-tab', 'network-stability-tab', 'network-redundancy-tab']) {
    await page.click(`.inner-tab[data-tab="${tabId}"]`);
    await expect(page.locator(`#${tabId}`)).toHaveClass(/active/);
  }

  expect(errors).toEqual([]);
});

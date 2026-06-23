import { test, expect } from '@playwright/test';

const BASE_URL = 'http://127.0.0.1:4173';

test('remaining tool pages have no console errors', async ({ page }) => {
  const errors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (error) => {
    errors.push(error.message);
  });

  await page.goto(BASE_URL);
  for (const pageKey of ['tool-delay', 'tool-performance', 'tool-planning-rules']) {
    await page.click(`.nav-item[data-page="${pageKey}"]`);
    await expect(page.locator(`#page-${pageKey}`)).toBeVisible();
  }

  expect(errors).toEqual([]);
});

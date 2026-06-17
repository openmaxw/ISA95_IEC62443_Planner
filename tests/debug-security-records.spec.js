import { test } from '@playwright/test';
const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';

test('inspect security modules', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.click('.nav-item[data-page="tool-cases"]');
  await page.click('.inner-tab[data-tab="case-mes-tab"]');
  await page.click('#load-case-mes');
  const data = await page.evaluate(() => ({
    secScenarioRecords,
    secConsequenceRecords,
    secExposureRecords,
    secBaselineRecords,
    secLimitRecords,
    secKeyRecords
  }));
  console.log(JSON.stringify(data));
});

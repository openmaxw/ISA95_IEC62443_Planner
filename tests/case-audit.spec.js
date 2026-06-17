import { test } from '@playwright/test';

const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';
const cases = [
  { key: 'mes', button: '#load-case-mes' },
  { key: 'fmcs', button: '#load-case-fmcs' },
  { key: 'field', button: '#load-case-field' },
];

for (const item of cases) {
  test(`audit ${item.key} outputs`, async ({ page }) => {
    await page.goto(BASE_URL);
    await page.click('.nav-item[data-page="tool-cases"]');
    if (item.key === 'fmcs') await page.click('.inner-tab[data-tab="case-fmcs-tab"]');
    if (item.key === 'field') await page.click('.inner-tab[data-tab="case-field-tab"]');
    await page.click(item.button);

    const read = async (nav, selector) => {
      await page.click(`.nav-item[data-page="${nav}"]`);
      return page.inputValue(selector);
    };

    const result = {
      app: await read('output-app', '#output-app-text'),
      design: await read('output-design-md', '#output-design-text'),
      topo: await read('output-topo', '#output-topo-text'),
      ip: await read('output-ip', '#output-ip-text'),
    };

    console.log(`CASE=${item.key}`);
    for (const [name, value] of Object.entries(result)) {
      console.log(`--- ${name} len=${value.length}`);
      console.log(value.slice(0, 1200));
    }
  });
}

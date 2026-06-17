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

    const readPreview = async (nav, selector) => {
      await page.click(`.nav-item[data-page="${nav}"]`);
      return (await page.locator(selector).innerText()).trim();
    };

    await page.click('.nav-item[data-page="output-topo"]');
    const topo = (await page.locator('#output-topo-text').inputValue()).trim();

    const result = {
      app: await readPreview('output-app', '#output-app-preview'),
      design: await readPreview('output-design-md', '#output-design-preview'),
      topo,
      ip: await readPreview('output-ip', '#output-ip-preview'),
    };

    console.log(`CASE=${item.key}`);
    for (const [name, value] of Object.entries(result)) {
      console.log(`--- ${name} len=${value.length}`);
      console.log(value.slice(0, 1200));
    }
  });
}

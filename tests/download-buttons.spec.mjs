import { test, expect } from '@playwright/test';
const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';

const cases = [
  ['output-app', '#page-output-app'],
  ['output-design-md', '#page-output-design-md'],
  ['output-ip', '#page-output-ip']
];

for (const [pageKey, pageSelector] of cases) {
  test(`only download button remains on ${pageKey}`, async ({ page }) => {
    await page.goto(BASE_URL);
    await page.click(`.nav-item[data-page="${pageKey}"]`);
    const actions = page.locator(`${pageSelector} .doc-actions .btn:visible`);
    await expect(actions).toHaveCount(1);
    await expect(actions).toContainText(['下载 Markdown']);
    await expect(page.locator(`${pageSelector}`).getByText('复制文本')).toHaveCount(0);
  });
}

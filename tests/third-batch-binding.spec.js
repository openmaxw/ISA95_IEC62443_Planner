import { test, expect } from '@playwright/test';

const BASE_URL = 'http://127.0.0.1:4173';

async function openPage(page, pageKey, pageId) {
  await page.click(`.nav-item[data-page="${pageKey}"]`);
  await expect(page.locator(`#${pageId}`)).toBeVisible();
}

test('third batch pages support default/add/edit/delete/select flow', async ({ page }) => {
  await page.goto(BASE_URL);

  await openPage(page, 'security-req', 'page-security-req');
  await expect(page.locator('#sec-scenario-summary-body tr')).toHaveCount(1);
  await page.fill('#sec-scenario-field-name', '远程维护');
  await expect(page.locator('#sec-scenario-summary-body tr').first()).toContainText('远程维护');
  await page.click('#sec-scenario-add-btn');
  await expect(page.locator('#sec-scenario-summary-body tr')).toHaveCount(2);
  await page.fill('#sec-scenario-field-name', '外部集成');
  await page.evaluate(() => window.__setThirdBatchSelection?.('secScenario', 0));
  await expect(page.locator('#sec-scenario-field-name')).toHaveValue('远程维护');
  await page.evaluate(() => window.__deleteThirdBatchRecord?.('secScenario', 1));
  await expect(page.locator('#sec-scenario-summary-body tr')).toHaveCount(1);

  await page.click('.inner-tab[data-tab="security-req-consequence"]');
  await expect(page.locator('#security-req-consequence')).toHaveClass(/active/);
  await page.selectOption('#sec-consequence-field-name', { index: 0 });
  await page.fill('#sec-consequence-field-impact', 'SCADA 服务中断影响生产');
  await expect(page.locator('#sec-consequence-summary-body tr').first()).toContainText('SCADA 服务中断影响生产');

  await openPage(page, 'env', 'page-env');
  await expect(page.locator('#env-summary-body tr')).toHaveCount(1);
  await page.selectOption('#env-field-topic', { index: 0 });
  await page.fill('#env-field-install', '高温车间桥架');
  await expect(page.locator('#env-summary-body tr').first()).toContainText('主项目范围');
  await page.click('#env-add-btn');
  await expect(page.locator('#env-summary-body tr')).toHaveCount(2);
  await page.fill('#env-field-install', '无线叉车通道');
  await page.evaluate(() => window.__setThirdBatchSelection?.('env', 0));
  await expect(page.locator('#env-field-install')).toHaveValue('高温车间桥架');

  await openPage(page, 'constraints', 'page-constraints');
  await expect(page.locator('#constraint-summary-body tr')).toHaveCount(1);
  await page.fill('#constraint-field-name', '停机窗口受限');
  await expect(page.locator('#constraint-summary-body tr').first()).toContainText('停机窗口受限');
  await page.click('#constraint-add-btn');
  await expect(page.locator('#constraint-summary-body tr')).toHaveCount(2);
  await page.fill('#constraint-field-name', '地址体系保留');
  await page.evaluate(() => window.__deleteThirdBatchRecord?.('constraints', 1));
  await expect(page.locator('#constraint-summary-body tr')).toHaveCount(1);

  await openPage(page, 'principles', 'page-principles');
  await expect(page.locator('#principle-summary-body tr')).toHaveCount(1);
  await page.fill('#principle-field-basis', '先保边界再顾运维');
  await expect(page.locator('#principle-summary-body tr').first()).toContainText('先保边界再顾运维');
  await page.click('#principle-add-btn');
  await expect(page.locator('#principle-summary-body tr')).toHaveCount(2);
  await page.fill('#principle-field-basis', '兼顾利旧与扩展');
  await page.evaluate(() => window.__setThirdBatchSelection?.('principles', 0));
  await expect(page.locator('#principle-field-basis')).toHaveValue('先保边界再顾运维');
});

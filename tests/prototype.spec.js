import { test, expect } from '@playwright/test';

const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';

async function readTextArea(page, selector) {
  return page.inputValue(selector);
}

test('prototype core flow works', async ({ page }) => {
  await page.goto(BASE_URL);
  await expect(page.locator('#page-project')).toBeVisible();

  await page.fill('#project-field-name', '包装车间网络升级');
  await page.fill('#project-field-customer', '某制造客户');
  await page.selectOption('#project-field-industry', '食品饮料');
  await page.selectOption('#project-field-scope', '单车间');
  await page.selectOption('#project-field-goal', '改造');
  await page.fill('#project-field-delivery', '拓扑 / IP 表 / 设备建议');

  await page.click('.nav-item[data-page="overview"]');
  await expect(page.locator('#page-overview')).toBeVisible();
  await page.fill('#overview-field-name', '一厂区包装车间');
  await page.fill('#overview-field-space', '1 个车间 / 2 条产线');
  await page.fill('#overview-field-distribution', '集中部署');
  await page.fill('#overview-field-cross', '无');
  await page.fill('#overview-field-scale', '约 40 个网络对象');

  await page.click('.nav-item[data-page="assets"]');
  await expect(page.locator('#page-assets')).toBeVisible();
  await page.fill('#asset-field-name', 'PLC-01');
  await page.selectOption('#asset-field-type', 'PLC');
  await page.fill('#asset-field-system', '包装控制系统');
  await page.selectOption('#asset-field-level', 'Level 1');

  await page.click('.nav-item[data-page="scene"]');
  await expect(page.locator('#page-scene')).toBeVisible();
  await page.fill('#scene-field-name', '包装线控制');
  await page.selectOption('#scene-field-source', 'PLC-01');
  await page.selectOption('#scene-field-target', 'PLC-01');
  await page.selectOption('#scene-field-purpose', '生产数据');
  await page.selectOption('#scene-field-medium', '有线');

  await page.click('.nav-item[data-page="principles"]');
  await expect(page.locator('#page-principles')).toBeVisible();
  await page.selectOption('#principle-field-category', '区域划分思路');
  await page.selectOption('#principle-field-main', '优先按业务单元');

  await page.click('.nav-item[data-page="security-design"]');
  await expect(page.locator('#page-security-design')).toBeVisible();
  await page.click('.inner-tab[data-tab="security-zone-tab"]');
  await page.fill('#zone-field-name', '控制区');
  await page.selectOption('#zone-field-object', 'PLC-01');
  await page.selectOption('#zone-field-type', '基础控制区');
  await page.selectOption('#zone-field-level', '高');

  await page.click('.inner-tab[data-tab="security-conduit-tab"]');
  await page.selectOption('#conduit-field-source', '控制区');
  await page.selectOption('#conduit-field-target', '信息处理区');
  await page.selectOption('#conduit-field-purpose', '数据采集');
  await page.selectOption('#conduit-field-medium', '有线');

  await page.click('.nav-item[data-page="network-design"]');
  await expect(page.locator('#page-network-design')).toBeVisible();
  await page.click('.inner-tab[data-tab="network-layer-tab"]');
  await page.fill('#layer-field-object', '包装车间网络');
  await page.fill('#layer-field-structure', '三层');
  await page.fill('#layer-field-policy', '便于隔离与管理');

  await page.click('.inner-tab[data-tab="network-seg-tab"]');
  await page.selectOption('#seg-field-zone', '控制区');
  await page.fill('#seg-field-id', 'VLAN 110');
  await page.fill('#seg-field-usage', 'PLC 与 HMI 控制通信');
  await page.fill('#seg-field-count', '20');

  await page.click('.nav-item[data-page="output-app"]');
  const appValue = await readTextArea(page, '#output-app-text');
  expect(appValue).toContain('包装车间网络升级');
  expect(appValue).toContain('某制造客户');
  expect(appValue).toContain('包装线控制');
  expect(appValue).toContain('PLC-01');

  await page.click('.nav-item[data-page="output-design-md"]');
  const designValue = await readTextArea(page, '#output-design-text');
  expect(designValue).toContain('控制区');
  expect(designValue).toContain('信息处理区');
  expect(designValue).toContain('三层');

  await page.click('.nav-item[data-page="output-ip"]');
  const ipValue = await readTextArea(page, '#output-ip-text');
  expect(ipValue).toContain('VLAN 110');
  expect(ipValue).toContain('控制区');
});

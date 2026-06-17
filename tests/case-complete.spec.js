import { test, expect } from '@playwright/test';

const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';
const cases = [
  { key: 'mes', tab: 'case-mes-tab', button: '#load-case-mes', must: ['工业防火墙', 'SCADA-01', 'VLAN 130', 'ENG-01'] },
  { key: 'fmcs', tab: 'case-fmcs-tab', button: '#load-case-fmcs', must: ['FMCS-Server', '工业防火墙', 'VLAN 220', '禁止跨子系统横向直通'] },
  { key: 'field', tab: 'case-field-tab', button: '#load-case-field', must: ['ENG-LAP-01', '接入交换机-01', 'VLAN 310', '维护'] },
];

for (const item of cases) {
  test(`case ${item.key} generates complete outputs`, async ({ page }) => {
    await page.goto(BASE_URL);
    await page.click('.nav-item[data-page="tool-cases"]');
    if (item.tab !== 'case-mes-tab') await page.click(`.inner-tab[data-tab="${item.tab}"]`);
    await page.click(item.button);

    const openPreview = async (nav, locator, downloadId) => {
      await page.click(`.nav-item[data-page="${nav}"]`);
      await expect(page.locator(locator)).toBeVisible();
      if (downloadId) await expect(page.locator(downloadId)).toBeVisible();
      return (await page.locator(locator).innerText()).trim();
    };

    const app = await openPreview('output-app', '#output-app-preview', '#download-app-md');
    const design = await openPreview('output-design-md', '#output-design-preview', '#download-design-md');
    await page.click('.nav-item[data-page="output-topo"]');
    await expect(page.locator('#output-topo-text')).toBeVisible();
    const topo = (await page.locator('#output-topo-text').inputValue()).trim();
    const ip = await openPreview('output-ip', '#output-ip-preview', '#download-ip-md');

    expect(app.length).toBeGreaterThan(180);
    expect(design.length).toBeGreaterThan(180);
    expect(topo.length).toBeGreaterThan(180);
    expect(ip.length).toBeGreaterThan(80);

    for (const text of [app, design, topo, ip]) {
      expect(text).not.toContain('如下：；');
    }

    expect(app).toContain('安全与实施背景');
    expect(app).toContain('应用特征总结');
    expect(app).toContain('建议的后续工作重点');
    expect(design).toContain('安全设计结果');
    expect(design).toContain('工程设计结果');
    expect(design).toContain('待确认事项');
    expect(topo).toContain('工业拓扑说明图');
    expect(ip).toContain('IP规划表');

    for (const keyword of item.must) {
      expect(app + design + topo + ip).toContain(keyword);
    }
  });
}

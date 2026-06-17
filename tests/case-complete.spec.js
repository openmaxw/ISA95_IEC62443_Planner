import { test, expect } from '@playwright/test';

const BASE_URL = 'http://127.0.0.1:8000/prototype/工业网络规划与设计系统.html';
const cases = [
  { key: 'mes', tab: 'case-mes-tab', button: '#load-case-mes', must: ['工业防火墙', 'SCADA-01', 'VLAN 130', '第三方维护终端接入'] },
  { key: 'fmcs', tab: 'case-fmcs-tab', button: '#load-case-fmcs', must: ['FMCS-Server', '工业防火墙', 'VLAN 220', '多子系统集中监控带来的横向扩散风险'] },
  { key: 'field', tab: 'case-field-tab', button: '#load-case-field', must: ['ENG-LAP-01', '接入交换机-01', 'VLAN 310', '维护终端误接入控制网'] },
];

for (const item of cases) {
  test(`case ${item.key} generates complete outputs`, async ({ page }) => {
    await page.goto(BASE_URL);
    await page.click('.nav-item[data-page="tool-cases"]');
    if (item.tab !== 'case-mes-tab') await page.click(`.inner-tab[data-tab="${item.tab}"]`);
    await page.click(item.button);

    const openText = async (nav, selector) => {
      await page.click(`.nav-item[data-page="${nav}"]`);
      return page.inputValue(selector);
    };

    const app = await openText('output-app', '#output-app-text');
    const design = await openText('output-design-md', '#output-design-text');
    const topo = await openText('output-topo', '#output-topo-text');
    const ip = await openText('output-ip', '#output-ip-text');

    for (const text of [app, design, topo, ip]) {
      expect(text.length).toBeGreaterThan(700);
      expect(text).not.toContain('如下：；');
    }

    expect(app).toContain('## 4. 安全与实施背景');
    expect(app).toContain('## 5. 应用特征总结');
    expect(app).toContain('## 6. 建议的后续工作重点');
    expect(design).toContain('## 2. 安全设计结果');
    expect(design).toContain('## 4. 工程设计结果');
    expect(design).toMatch(/当前仍需进一步确认的事项如下：.+/s);
    expect(topo).toContain('## 3. 安全结构');
    expect(ip).toContain('## 3. 地址与分段依据');

    for (const keyword of item.must) {
      expect(app + design + topo + ip).toContain(keyword);
    }
  });
}

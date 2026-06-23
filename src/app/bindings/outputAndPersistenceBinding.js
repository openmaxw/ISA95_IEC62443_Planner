import { buildAppMarkdown, buildDesignMarkdown, buildTopoPrompt, buildIpMarkdown } from '../../output/outputBuilders.js';
import { caseTemplates } from '../../templates/caseTemplates.js';
import { fieldDictionary } from '../../schema/fieldDictionary.js';
import { normalizeCaseTemplate } from '../../templates/normalizeCaseTemplate.js';

export function bindOutputAndPersistence(store) {
  installOutputRendering(store);
  installCopyActions();
  installPersistence(store);
  installCaseTemplates(store);
  refreshOutputs(store);
  store.subscribe(() => refreshOutputs(store));
}

function installCopyActions() {
  document.querySelectorAll('[data-copy-target]').forEach((button) => {
    if (button.dataset.bound === '1') return;
    button.dataset.bound = '1';
    button.addEventListener('click', async () => {
      const targetId = button.dataset.copyTarget;
      const target = targetId ? document.getElementById(targetId) : null;
      if (!target) return;
      const text = target.value || target.textContent || '';
      const oldText = button.textContent;
      try {
        await navigator.clipboard.writeText(text);
      } catch (error) {
        if (typeof target.select === 'function') {
          target.select();
        }
        document.execCommand('copy');
      }
      button.textContent = '已复制';
      window.setTimeout(() => {
        button.textContent = oldText;
      }, 1200);
    });
  });
}

function installCaseTemplates(store) {
  installCaseTabs();
  installCaseAction(store, 'mes');
  installCaseAction(store, 'fmcs');
  installCaseAction(store, 'field');
}

function installCaseTabs() {
  document.querySelectorAll('#page-tool-cases .inner-tab[data-tab]').forEach((tab) => {
    if (tab.dataset.bound === '1') return;
    tab.dataset.bound = '1';
    tab.addEventListener('click', () => {
      const tabId = tab.dataset.tab;
      document.querySelectorAll('#page-tool-cases .inner-tab[data-tab]').forEach((node) => {
        node.classList.toggle('active', node.dataset.tab === tabId);
      });
      document.querySelectorAll('#page-tool-cases .inner-panel').forEach((node) => {
        node.classList.toggle('active', node.id === tabId);
      });
    });
  });
}

function installCaseAction(store, key) {
  const loadBtn = document.getElementById(`load-case-${key}`);
  const useBtn = document.getElementById(`use-case-${key}`);
  if (loadBtn && loadBtn.dataset.bound !== '1') {
    loadBtn.dataset.bound = '1';
    loadBtn.addEventListener('click', () => {
      store.replaceState(mergeTemplateIntoState(store.getState(), caseTemplates[key]));
      setStorageStatus(`已加载案例数据：${key}`);
    });
  }
  if (useBtn && useBtn.dataset.bound !== '1') {
    useBtn.dataset.bound = '1';
    useBtn.addEventListener('click', () => {
      const next = mergeTemplateIntoState(store.getState(), caseTemplates[key]);
      store.replaceState(next);
      const nameInput = document.getElementById('project-storage-name');
      if (nameInput) nameInput.value = next.projectRecords?.[0]?.name || '';
      setStorageStatus(`已按模板载入新项目：${key}`);
    });
  }
}

function mergeTemplateIntoState(currentState, template) {
  const normalized = normalizeCaseTemplate(template, fieldDictionary);
  return {
    ...currentState,
    ...structuredClone(normalized),
    selections: {},
    activePage: 'project',
  };
}

function installOutputRendering(store) {
  const appBtn = document.getElementById('download-app-md');
  if (appBtn && appBtn.dataset.bound !== '1') {
    appBtn.dataset.bound = '1';
    appBtn.addEventListener('click', () => {
      downloadMarkdown('应用概要.md', buildAppMarkdown(store.getState()), 'download-app-status');
    });
  }

  const designBtn = document.getElementById('download-design-md');
  if (designBtn && designBtn.dataset.bound !== '1') {
    designBtn.dataset.bound = '1';
    designBtn.addEventListener('click', () => {
      downloadMarkdown('设计概要.md', buildDesignMarkdown(store.getState()), 'download-design-status');
    });
  }

  const ipBtn = document.getElementById('download-ip-md');
  if (ipBtn && ipBtn.dataset.bound !== '1') {
    ipBtn.dataset.bound = '1';
    ipBtn.addEventListener('click', () => {
      downloadMarkdown('IP规划.md', buildIpMarkdown(store.getState()), 'download-ip-status');
    });
  }
}

function renderIpTablePreview(state) {
  const target = document.getElementById('output-ip-preview');
  if (!target) return;
  const segRecords = state.segRecords ?? [];
  const conduitRecords = state.conduitRecords ?? [];
  const constraintRecords = state.constraintRecords ?? [];
  const techSelectionRecords = state.techSelectionRecords ?? [];
  const layerRecords = state.layerRecords ?? [];

  const hasMeaningfulSeg = segRecords.some((record) => ['zone', 'object', 'id', 'range', 'gateway', 'gatewayNode', 'fixed', 'usage', 'count', 'reserve', 'expand', 'margin', 'note'].some((key) => record?.[key]));
  const previewSegs = hasMeaningfulSeg ? segRecords : [
    {
      zone: '控制区',
      id: 'VLAN 130 / 192.168.130.0/24',
      gateway: '192.168.130.1',
      gatewayNode: '控制区三层交换机',
      fixed: 'PLC / HMI / 工程师站',
      mode: '固定地址',
      usage: '控制通信与设备管理',
      count: '48',
      reserve: '20%',
      expand: '按产线工位扩容',
      note: '关键控制对象独立网段',
    },
    {
      zone: '信息处理区',
      id: 'VLAN 110 / 192.168.110.0/24',
      gateway: '192.168.110.1',
      gatewayNode: '核心三层交换机',
      fixed: 'MES / 历史库 / 管理终端',
      mode: '固定+动态',
      usage: '应用服务与管理访问',
      count: '40',
      reserve: '20%',
      expand: '按服务器与终端数量扩容',
      note: '与控制区通过边界设备隔离',
    },
  ];

  const layerText = (layerRecords ?? []).map((item) => item?.structure).filter(Boolean).join('；') || '核心 / 汇聚 / 接入';
  const rows = previewSegs.map((record) => {
    const zone = record.zone || record.object || '待确认';
    const idText = record.id || '待确认';
    const parts = String(idText).split('/');
    const vlanText = parts[0] ? parts[0].trim() : '待确认';
    const subnetText = parts.length > 1 ? parts.slice(1).join('/').trim() : (record.range || '待确认');
    const gateway = record.gateway || '待确认';
    const gatewayNode = record.gatewayNode || '待确认';
    const fixed = record.fixed || '待确认';
    const dynamicText = record.mode ? (record.mode.includes('固定') ? '固定地址为主，动态地址按接入终端和维护终端预留' : record.mode) : '待确认';
    const usage = record.usage || record.purpose || '待确认';
    const count = record.count || '待确认';
    const reserve = record.reserve || '待确认';
    const expand = record.expand || record.margin || '待确认';
    const basisText = `${record.objectType ? '对象类型:' + record.objectType + ' / ' : ''}${record.capacityBasis ? '容量依据:' + record.capacityBasis : ''}` || '待确认';
    const accessText = conduitRecords.map((item) => item?.control && item?.source === zone ? `${item.target || ''}:${item.control}` : '').filter(Boolean).join('；') || (zone === '控制区' ? '仅允许受控访问' : '经边界设备受控开放');
    return `<tr><td>${escapeHtml(zone)}</td><td>${escapeHtml(layerText)}</td><td>${escapeHtml(vlanText)}</td><td>${escapeHtml(subnetText)}</td><td>${escapeHtml(gateway)}</td><td>${escapeHtml(gatewayNode)}</td><td>${escapeHtml(subnetText)}</td><td>${escapeHtml(fixed)}</td><td>${escapeHtml(dynamicText)}</td><td>${escapeHtml(usage)}</td><td>${escapeHtml(count)}</td><td>${escapeHtml(reserve)}</td><td>${escapeHtml(expand)}</td><td>${escapeHtml(basisText || '待确认')}</td><td>${escapeHtml(accessText)}</td><td>${escapeHtml(record.note || '待确认')}</td></tr>`;
  }).join('');

  const natText = techSelectionRecords.map((record) => record?.technology === 'NAT' ? `${record.scopeTarget || record.name || ''}${record.goal ? ' / 目标:' + record.goal : ''}${record.constraint ? ' / 约束:' + record.constraint : ''}` : '').filter(Boolean).join('；') || '当前未定义 NAT 或地址转换关系';
  const pendingItems = [
    ...segRecords.map((record) => !record?.id ? `${record.zone || record.object || '未命名区域'}缺少 VLAN / 子网标识` : ''),
    ...segRecords.map((record) => !record?.gateway ? `${record.zone || record.object || '未命名区域'}缺少网关地址` : ''),
    ...segRecords.map((record) => !record?.count ? `${record.zone || record.object || '未命名区域'}缺少容量数量依据` : ''),
    ...constraintRecords.map((record) => record?.name && !record?.existing ? `${record.name} 尚未明确现网继承规则` : ''),
  ].filter(Boolean).join('；') || '当前关键地址规划字段已满足表格输出要求。';

  target.innerHTML = `<div class="doc-preview"><h2>IP规划表</h2><p>以下表格根据当前地址分段结果自动整理，可直接用于实施讨论、方案交底与交付整理。</p><div class="table-wrap"><table><thead><tr><th>区域名称</th><th>网络层级</th><th>VLAN</th><th>子网 / 掩码</th><th>网关地址</th><th>网关位置</th><th>地址范围</th><th>固定地址对象</th><th>动态地址策略</th><th>地址用途</th><th>预计数量</th><th>预留</th><th>扩展依据</th><th>容量依据</th><th>访问控制要求</th><th>备注</th></tr></thead><tbody>${rows}</tbody></table></div><h3>规划说明</h3><p>规划结果优先依据区域边界、对象类型、运维边界和未来扩容要求进行分段；对于尚未补齐的网关、容量或继承规则，建议在实施前完成最终确认。</p><h3>NAT / 地址转换关系</h3><p>${escapeHtml(natText)}</p><h3>待确认项</h3><p>${escapeHtml(pendingItems)}</p></div>`;
}

function markdownToHtml(markdown) {
  const lines = String(markdown || '').split('\n');
  const html = [];
  let inList = false;
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      if (inList) {
        html.push('</ul>');
        inList = false;
      }
      continue;
    }
    if (line.startsWith('### ')) {
      if (inList) {
        html.push('</ul>');
        inList = false;
      }
      html.push(`<h3>${escapeHtml(line.slice(4))}</h3>`);
    } else if (line.startsWith('## ')) {
      if (inList) {
        html.push('</ul>');
        inList = false;
      }
      html.push(`<h2>${escapeHtml(line.slice(3))}</h2>`);
    } else if (line.startsWith('# ')) {
      if (inList) {
        html.push('</ul>');
        inList = false;
      }
      html.push(`<h1>${escapeHtml(line.slice(2))}</h1>`);
    } else if (line.startsWith('- ')) {
      if (!inList) {
        html.push('<ul>');
        inList = true;
      }
      html.push(`<li>${escapeHtml(line.slice(2))}</li>`);
    } else {
      if (inList) {
        html.push('</ul>');
        inList = false;
      }
      html.push(`<p>${escapeHtml(line)}</p>`);
    }
  }
  if (inList) html.push('</ul>');
  return html.join('');
}

function downloadMarkdown(filename, content, statusId) {
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
  const status = document.getElementById(statusId);
  if (status) status.textContent = `已导出 Markdown：${filename}`;
}

function refreshOutputs(store) {
  const state = store.getState();
  const appPreview = document.getElementById('output-app-preview');
  if (appPreview) appPreview.innerHTML = markdownToHtml(buildAppMarkdown(state));

  const designPreview = document.getElementById('output-design-preview');
  if (designPreview) designPreview.innerHTML = markdownToHtml(buildDesignMarkdown(state));

  const topoText = document.getElementById('output-topo-text');
  if (topoText) topoText.value = buildTopoPrompt(state);

  const ipPreview = document.getElementById('output-ip-preview');
  if (ipPreview) renderIpTablePreview(state);

  const storageName = document.getElementById('project-storage-name');
  if (storageName && document.activeElement !== storageName) {
    storageName.value = state.projectRecords?.[0]?.name || '';
  }
  refreshSavedProjects();
}

function installPersistence(store) {
  const saveBtn = document.getElementById('project-save-btn');
  const loadBtn = document.getElementById('project-load-btn');
  const deleteBtn = document.getElementById('project-delete-btn');
  const exportBtn = document.getElementById('project-export-btn');
  const importTriggerBtn = document.getElementById('project-import-trigger-btn');
  const importFile = document.getElementById('project-import-file');

  if (saveBtn && saveBtn.dataset.bound !== '1') {
    saveBtn.dataset.bound = '1';
    saveBtn.addEventListener('click', () => {
      const name = getStorageName(store);
      const all = readProjects();
      all[name] = store.getState();
      localStorage.setItem('industrial-network-planner-projects', JSON.stringify(all));
      setStorageStatus(`已保存项目：${name}`);
      refreshSavedProjects(name);
    });
  }

  if (loadBtn && loadBtn.dataset.bound !== '1') {
    loadBtn.dataset.bound = '1';
    loadBtn.addEventListener('click', () => {
      const select = document.getElementById('project-storage-select');
      const key = select?.value;
      const all = readProjects();
      if (!key || !all[key]) {
        setStorageStatus('未找到可加载项目。');
        return;
      }
      store.replaceState(all[key]);
      setStorageStatus(`已加载项目：${key}`);
      refreshSavedProjects(key);
    });
  }

  if (deleteBtn && deleteBtn.dataset.bound !== '1') {
    deleteBtn.dataset.bound = '1';
    deleteBtn.addEventListener('click', () => {
      const select = document.getElementById('project-storage-select');
      const key = select?.value;
      const all = readProjects();
      if (!key || !all[key]) {
        setStorageStatus('未找到可删除项目。');
        return;
      }
      delete all[key];
      localStorage.setItem('industrial-network-planner-projects', JSON.stringify(all));
      setStorageStatus(`已删除项目：${key}`);
      refreshSavedProjects();
    });
  }

  if (exportBtn && exportBtn.dataset.bound !== '1') {
    exportBtn.dataset.bound = '1';
    exportBtn.addEventListener('click', () => {
      window.__lastExportedProjectJson = JSON.stringify(store.getState());
      setStorageStatus('已导出 JSON 到内存缓存。');
    });
  }

  if (importTriggerBtn && importTriggerBtn.dataset.bound !== '1') {
    importTriggerBtn.dataset.bound = '1';
    importTriggerBtn.addEventListener('click', () => importFile?.click());
  }

  if (importFile && importFile.dataset.bound !== '1') {
    importFile.dataset.bound = '1';
    importFile.addEventListener('change', async () => {
      const file = importFile.files?.[0];
      if (!file) return;
      const text = await file.text();
      const parsed = JSON.parse(text);
      store.replaceState(parsed);
      setStorageStatus('已导入 JSON 项目数据。');
    });
  }
}

function getStorageName(store) {
  const input = document.getElementById('project-storage-name');
  return input?.value?.trim() || store.getState().projectRecords?.[0]?.name || '未命名项目';
}

function readProjects() {
  try {
    return JSON.parse(localStorage.getItem('industrial-network-planner-projects') || '{}');
  } catch {
    return {};
  }
}

function refreshSavedProjects(selected) {
  const select = document.getElementById('project-storage-select');
  if (!select) return;
  const all = readProjects();
  const keys = Object.keys(all);
  if (!keys.length) {
    select.innerHTML = '<option>暂无已保存项目</option>';
    return;
  }
  select.innerHTML = keys.map((key) => `<option>${escapeHtml(key)}</option>`).join('');
  if (selected && keys.includes(selected)) select.value = selected;
}

function setStorageStatus(text) {
  const node = document.getElementById('project-storage-status');
  if (node) node.textContent = text;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

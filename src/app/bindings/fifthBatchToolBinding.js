import { fifthBatchToolSchema } from '../../schema/fifthBatchToolSchema.js';
import { createDefaultRecord } from '../../store/domainModels.js';
import { createRecordPageBinder } from './createRecordPageBinder.js';
import { planningRuleSeed, planningRuleTabMeta } from './planningRuleSeed.js';

const GENERAL_TOOL_SCHEMA = Object.fromEntries(
  Object.entries(fifthBatchToolSchema).filter(([pageKey]) => pageKey !== 'planningRule'),
);

export function bindFifthBatchTools(store) {
  const binder = createRecordPageBinder({
    store,
    schemaMap: GENERAL_TOOL_SCHEMA,
    createDefaultRecord: (recordKey) => createDefaultRecord(recordKey),
    selectionMode: 'row',
    deleteButtonClass: 'fifth-tool-delete-link',
  });

  ensurePlanningRuleSeed(store);
  binder.ensureDefaults();
  binder.installAddButtons();
  binder.installFieldSync();
  const planningRuleApi = installPlanningRuleRuntime(store);
  binder.refreshAll();
  planningRuleApi.refresh();
  store.subscribe(() => {
    binder.refreshAll();
    planningRuleApi.refresh();
  });
}

function ensurePlanningRuleSeed(store) {
  const current = store.getState().planningRuleRecords ?? [];
  const hasMeaningful = current.some((record) => record?.name && record?.trigger && record?.recommend);
  if (!hasMeaningful) {
    store.patchEntity('planningRuleRecords', structuredClone(planningRuleSeed));
  }
}

function installPlanningRuleRuntime(store) {
  let activeTabId = 'planning-rules-topology-tab';
  let activePlanningRuleIndex = 0;

  const summaryBody = document.getElementById('planning-rule-summary-body');
  const addButton = document.getElementById('planning-rule-add-btn');
  const fields = {
    name: document.getElementById('planning-rule-field-name'),
    domain: document.getElementById('planning-rule-field-domain'),
    trigger: document.getElementById('planning-rule-field-trigger'),
    scene: document.getElementById('planning-rule-field-scene'),
    recommend: document.getElementById('planning-rule-field-recommend'),
    avoid: document.getElementById('planning-rule-field-avoid'),
    reason: document.getElementById('planning-rule-field-reason'),
    impact: document.getElementById('planning-rule-field-impact'),
    example: document.getElementById('planning-rule-field-example'),
    note: document.getElementById('planning-rule-field-note'),
  };

  function normalizeCategory(record) {
    return record.category || (planningRuleTabMeta[activeTabId] || {}).category || '拓扑设计';
  }

  function getRecords() {
    return store.getState().planningRuleRecords ?? [];
  }

  function getVisibleIndexes() {
    const meta = planningRuleTabMeta[activeTabId] || { category: '拓扑设计' };
    return getRecords()
      .map((record, index) => ({ record, index }))
      .filter(({ record }) => normalizeCategory(record) === meta.category)
      .map(({ index }) => index);
  }

  function renderTabs() {
    document.querySelectorAll('#page-tool-planning-rules .planning-rule-tab').forEach((node) => {
      node.classList.toggle('active', node.dataset.tab === activeTabId);
    });
  }

  function renderSummary() {
    if (!summaryBody) return;
    const records = getRecords();
    const visibleIndexes = getVisibleIndexes();
    summaryBody.innerHTML = visibleIndexes.map((actualIndex) => {
      const record = records[actualIndex] || {};
      const active = actualIndex === activePlanningRuleIndex ? ' active' : '';
      return `<tr class="selectable-row${active}" data-planning-rule-index="${actualIndex}"><td>${escapeHtml(record.name || '')}</td><td>${escapeHtml(record.category || '')}</td><td>${escapeHtml(record.trigger || '')}</td><td>${escapeHtml(record.recommend || '')}</td><td>${escapeHtml(record.impact || '')}</td><td><span class="action-link planning-rule-delete-link">删除</span></td></tr>`;
    }).join('');
  }

  function renderEditor(index) {
    const record = getRecords()[index];
    if (!record) return;
    Object.entries(fields).forEach(([key, element]) => {
      if (!element) return;
      const nextValue = record[key] || '';
      if (element.value !== nextValue) element.value = nextValue;
    });
  }

  function loadRecord(index) {
    activePlanningRuleIndex = index;
    renderSummary();
    renderEditor(index);
  }

  function loadVisibleRecord(visibleIndex = 0) {
    const visibleIndexes = getVisibleIndexes();
    const actualIndex = visibleIndexes[visibleIndex] ?? visibleIndexes[0] ?? 0;
    loadRecord(actualIndex);
  }

  function bindRowActions() {
    if (!summaryBody || summaryBody.dataset.bound === '1') return;
    summaryBody.dataset.bound = '1';
    summaryBody.addEventListener('click', (event) => {
      const deleteNode = event.target.closest('.planning-rule-delete-link');
      if (deleteNode) {
        event.stopPropagation();
        const row = deleteNode.closest('tr');
        if (!row) return;
        const index = Number(row.getAttribute('data-planning-rule-index') || 0);
        const next = [...getRecords()];
        next.splice(index, 1);
        if (!next.length) {
          const meta = planningRuleTabMeta[activeTabId] || planningRuleTabMeta['planning-rules-topology-tab'];
          next.push(createPlanningRuleRecord(meta));
        }
        store.patchEntity('planningRuleRecords', next);
        loadVisibleRecord(0);
        return;
      }
      const row = event.target.closest('.selectable-row');
      if (!row || !summaryBody.contains(row)) return;
      loadRecord(Number(row.getAttribute('data-planning-rule-index') || 0));
    });
  }

  function bindFieldActions() {
    Object.entries(fields).forEach(([key, element]) => {
      if (!element || element.dataset.bound === '1') return;
      element.dataset.bound = '1';
      const sync = () => {
        const records = [...getRecords()];
        if (!records[activePlanningRuleIndex]) return;
        records[activePlanningRuleIndex] = {
          ...records[activePlanningRuleIndex],
          [key]: element.value,
        };
        store.patchEntity('planningRuleRecords', records);
      };
      element.addEventListener('input', sync);
      element.addEventListener('change', sync);
    });
  }

  function bindTabs() {
    document.querySelectorAll('#page-tool-planning-rules .planning-rule-tab').forEach((tab) => {
      if (tab.dataset.bound === '1') return;
      tab.dataset.bound = '1';
      tab.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        activeTabId = tab.dataset.tab || 'planning-rules-topology-tab';
        renderTabs();
        renderSummary();
        loadVisibleRecord(0);
      });
    });
  }

  if (addButton && addButton.dataset.bound !== '1') {
    addButton.dataset.bound = '1';
    addButton.addEventListener('click', () => {
      const meta = planningRuleTabMeta[activeTabId] || planningRuleTabMeta['planning-rules-topology-tab'];
      const next = [...getRecords(), createPlanningRuleRecord(meta)];
      store.patchEntity('planningRuleRecords', next);
      loadRecord(next.length - 1);
    });
  }

  bindTabs();
  bindRowActions();
  bindFieldActions();

  return {
    refresh() {
      const visibleIndexes = getVisibleIndexes();
      if (!visibleIndexes.includes(activePlanningRuleIndex)) {
        activePlanningRuleIndex = visibleIndexes[0] ?? 0;
      }
      renderTabs();
      renderSummary();
      renderEditor(activePlanningRuleIndex);
    },
  };
}

function createPlanningRuleRecord(meta) {
  return {
    ...createDefaultRecord('planningRule'),
    domain: meta?.domain || '网络设计',
    category: meta?.category || '拓扑设计',
  };
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

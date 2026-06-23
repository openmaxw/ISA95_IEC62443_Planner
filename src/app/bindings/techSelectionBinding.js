import { setSelectOptions } from './selectOptions.js';
import { createDefaultRecord } from '../../store/domainModels.js';
import { createRecordPageBinder } from './createRecordPageBinder.js';
import { techSelectionSchema } from '../../schema/techSelectionSchema.js';

const technologyOptions = {
  '可靠性技术': ['PRP', 'HSR', 'MRP', '链路聚合'],
  '实时/确定性技术': ['TSN', 'PROFINET IRT', 'EtherCAT'],
  '有线承载技术': ['标准工业以太网', '工业光纤', '工业环网'],
  '无线接入技术': ['工业 Wi-Fi', '5G 专网', 'LoRa'],
  '时间同步技术': ['NTP', 'PTP', 'IEEE 1588'],
  '边界访问技术': ['工业防火墙', 'NAT', 'VPN', '堡垒机'],
  '边缘接入技术': ['边缘网关', '协议转换网关', '数据采集网关'],
  '其他': ['自定义技术'],
};

export function bindTechSelectionPage(store) {
  const binder = createRecordPageBinder({
    store,
    schemaMap: techSelectionSchema,
    createDefaultRecord: (recordKey) => createDefaultRecord(recordKey),
    selectionMode: 'row',
    deleteButtonClass: 'tech-selection-delete-link',
    onBeforeRefresh: () => {
      syncScopeTargets(store);
      syncTechnologyOptions();
    },
    onAfterSelection: () => {
      syncScopeTargets(store);
      syncTechnologyOptions();
    },
  });

  binder.ensureDefaults();
  binder.installAddButtons();
  binder.installFieldSync();
  installCategoryAndScopeSync(store, binder);
  binder.refreshAll();
  store.subscribe(() => binder.refreshAll());

  window.__setTechSelectionSelection = (pageKey, index) => binder.selectRecord(pageKey, index);
  window.__deleteTechSelectionRecord = (pageKey, index) => binder.deleteRecord(pageKey, index);
}

function installCategoryAndScopeSync(store, binder) {
  const category = document.getElementById('tech-selection-field-category');
  const scopeType = document.getElementById('tech-selection-field-scope-type');
  if (category && category.dataset.extraBound !== '1') {
    category.dataset.extraBound = '1';
    category.addEventListener('change', () => syncTechnologyOptions());
  }
  if (scopeType && scopeType.dataset.extraBound !== '1') {
    scopeType.dataset.extraBound = '1';
    scopeType.addEventListener('change', () => syncScopeTargets(store));
  }
}

function syncTechnologyOptions() {
  const category = document.getElementById('tech-selection-field-category');
  const technology = document.getElementById('tech-selection-field-technology');
  const help = document.getElementById('tech-selection-technology-help');
  if (!category || !technology) return;
  const options = technologyOptions[category.value] ?? ['自定义技术'];
  setSelectOptions('tech-selection-field-technology', options);
  if (help) help.textContent = `当前技术类别可选：${options.join(' / ')}`;
}

function syncScopeTargets(store) {
  const scopeType = document.getElementById('tech-selection-field-scope-type');
  const target = document.getElementById('tech-selection-field-scope-target');
  if (!scopeType || !target) return;
  let values = [];
  switch (scopeType.value) {
    case '区域':
      values = (store.getState().zoneRecords ?? []).map((record) => record.name).filter(Boolean);
      break;
    case '通道':
      values = (store.getState().conduitRecords ?? []).map((record) => `${record.source || '未命名'} → ${record.target || '未命名'}`).filter(Boolean);
      break;
    case '对象':
      values = (store.getState().assetRecords ?? []).map((record) => record.name).filter(Boolean);
      break;
    case '链路':
      values = (store.getState().linkRecords ?? []).map((record) => `${record.source || '未命名'} → ${record.target || '未命名'}`).filter(Boolean);
      break;
    case '场景':
      values = (store.getState().sceneRecords ?? []).map((record) => record.name).filter(Boolean);
      break;
  }
  setSelectOptions('tech-selection-field-scope-target', values.length ? values : ['待补充目标']);
}

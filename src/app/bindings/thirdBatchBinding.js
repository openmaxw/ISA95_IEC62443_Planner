import { setSelectOptions } from './selectOptions.js';
import { thirdBatchPageSchema } from '../../schema/thirdBatchPageSchema.js';
import { createDefaultRecord } from '../../store/domainModels.js';
import { createRecordPageBinder } from './createRecordPageBinder.js';
import { createTabbedRecordCoordinator } from './createTabbedRecordCoordinator.js';

const entityKeyMap = {
  secScenarios: 'secScenario',
  secConsequences: 'secConsequence',
  secExposures: 'secExposure',
  secBaselines: 'secBaseline',
  secLimits: 'secLimit',
  secKeys: 'secKey',
  constraints: 'constraint',
  principles: 'principle',
};

export function bindThirdBatchPages(store) {
  const coordinator = createTabbedRecordCoordinator({
    pageRootSelector: '#page-security-req',
    tabSelector: '.inner-tab[data-tab]',
    panelSelector: '.inner-panel',
    editorSelector: '.security-req-editor',
    activeTabId: 'security-req-scenario',
    editorVisibility: 'display',
  });

  const binder = createRecordPageBinder({
    store,
    schemaMap: thirdBatchPageSchema,
    createDefaultRecord: (recordKey) => createDefaultRecord(recordKey),
    getPageRecordKey: (pageKey) => entityKeyMap[pageKey] || pageKey,
    selectionMode: 'row',
    deleteButtonClass: 'third-batch-delete-link',
    onBeforeRefresh: () => syncSecurityReqOptions(store),
  });

  binder.ensureDefaults();
  coordinator.installTabs();
  binder.installAddButtons();
  binder.installFieldSync();
  binder.refreshAll();
  store.subscribe(() => binder.refreshAll());

  window.__setThirdBatchSelection = (pageKey, index) => binder.selectRecord(pageKey, index);
  window.__deleteThirdBatchRecord = (pageKey, index) => binder.deleteRecord(pageKey, index);
}

function syncSecurityReqOptions(store) {
  const assetNames = (store.getState().assetRecords ?? []).map((record) => record.name).filter(Boolean);
  const fallbackAssets = assetNames.length ? assetNames : ['未命名对象'];
  const scopeNames = (store.getState().overviewRecords ?? []).map((record) => record.name).filter(Boolean);
  const fallbackScopes = scopeNames.length ? scopeNames : ['待补充范围'];

  setSelectOptions('sec-consequence-field-name', fallbackAssets);
  setSelectOptions('sec-exposure-field-name', fallbackAssets);
  setSelectOptions('sec-baseline-field-object', fallbackAssets);
  setSelectOptions('sec-limit-field-object', fallbackAssets);
  setSelectOptions('sec-key-field-name', fallbackAssets);
  setSelectOptions('env-field-topic', fallbackScopes);
  setSelectOptions('constraint-field-scope', fallbackScopes);
  setSelectOptions('principle-field-scope', fallbackScopes);
}

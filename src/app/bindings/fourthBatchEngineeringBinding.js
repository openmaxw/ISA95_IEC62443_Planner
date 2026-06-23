import { setSelectOptions } from './selectOptions.js';
import { fourthBatchEngineeringSchema } from '../../schema/fourthBatchEngineeringSchema.js';
import { createDefaultRecord } from '../../store/domainModels.js';
import { createRecordPageBinder } from './createRecordPageBinder.js';
import { createTabbedRecordCoordinator } from './createTabbedRecordCoordinator.js';

export function bindFourthBatchEngineeringPages(store) {
  const coordinator = createTabbedRecordCoordinator({
    pageRootSelector: '#page-engineering-design',
    tabSelector: '.inner-tab[data-tab]',
    panelSelector: '.inner-panel',
    editorSelector: '.engineering-editor',
    activeTabId: 'engineering-access-tab',
  });

  const binder = createRecordPageBinder({
    store,
    schemaMap: fourthBatchEngineeringSchema,
    createDefaultRecord: (recordKey) => createDefaultRecord(recordKey),
    selectionMode: 'row',
    deleteButtonClass: 'fourth-engineering-delete-link',
    onBeforeRefresh: () => syncDynamicOptions(store),
  });

  binder.ensureDefaults();
  coordinator.installTabs();
  binder.installAddButtons();
  binder.installFieldSync();
  binder.refreshAll();
  store.subscribe(() => binder.refreshAll());

  window.__setFourthEngineeringSelection = (pageKey, index) => binder.selectRecord(pageKey, index);
  window.__deleteFourthEngineeringRecord = (pageKey, index) => binder.deleteRecord(pageKey, index);
}

function syncDynamicOptions(store) {
  const assetNames = (store.getState().assetRecords ?? []).map((record) => record.name).filter(Boolean);
  const overviewNames = (store.getState().overviewRecords ?? []).map((record) => record.name).filter(Boolean);
  const sceneNames = (store.getState().sceneRecords ?? []).map((record) => record.name).filter(Boolean);

  setSelectOptions('access-field-object', assetNames.length ? assetNames : ['未命名对象']);
  setSelectOptions('access-field-scope', overviewNames.length ? overviewNames : ['待补充范围']);
  setSelectOptions('selection-field-object', assetNames.length ? assetNames : ['未命名对象']);
  setSelectOptions('deployment-field-object', assetNames.length ? assetNames : ['未命名对象']);
  setSelectOptions('deployment-field-location', overviewNames.length ? overviewNames : ['待补充范围']);
  setSelectOptions('link-field-source', assetNames.length ? assetNames : ['未命名对象']);
  setSelectOptions('link-field-target', assetNames.length ? assetNames : ['未命名对象']);
  setSelectOptions('link-field-scene', sceneNames.length ? sceneNames : ['未命名业务']);
  setSelectOptions('link-field-source-location', overviewNames.length ? overviewNames : ['待补充范围']);
  setSelectOptions('link-field-target-location', overviewNames.length ? overviewNames : ['待补充范围']);
}

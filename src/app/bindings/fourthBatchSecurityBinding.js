import { setSelectOptions } from './selectOptions.js';
import { fourthBatchSecuritySchema } from '../../schema/fourthBatchSecuritySchema.js';
import { createDefaultRecord } from '../../store/domainModels.js';
import { createRecordPageBinder } from './createRecordPageBinder.js';
import { createTabbedRecordCoordinator } from './createTabbedRecordCoordinator.js';

export function bindFourthBatchSecurityPages(store) {
  const coordinator = createTabbedRecordCoordinator({
    pageRootSelector: '#page-security-design',
    tabSelector: '.inner-tab[data-tab]',
    panelSelector: '.inner-panel',
    editorSelector: '.security-editor',
    activeTabId: 'security-zone-tab',
    editorVisibility: 'hidden',
  });

  const binder = createRecordPageBinder({
    store,
    schemaMap: fourthBatchSecuritySchema,
    createDefaultRecord: (recordKey) => createDefaultRecord(recordKey),
    selectionMode: 'row',
    deleteButtonClass: 'security-delete-button',
    onBeforeRefresh: () => syncDynamicOptions(store),
    onAfterSelection: ({ pageKey }) => {
      syncDynamicOptions(store);
      coordinator.sync(tabIdByPageKey[pageKey] || 'security-zone-tab');
    },
  });

  binder.ensureDefaults();
  coordinator.installTabs();
  binder.installAddButtons();
  binder.installFieldSync();
  binder.refreshAll();
  store.subscribe(() => binder.refreshAll());

  window.__setFourthSecuritySelection = (pageKey, index) => {
    store.setSelection(pageKey, index);
    syncDynamicOptions(store);
    coordinator.sync(tabIdByPageKey[pageKey] || 'security-zone-tab');
    const schema = fourthBatchSecuritySchema[pageKey];
    const records = store.getState()[schema.entityKey] ?? [];
    const record = records[index] ?? createDefaultRecord(pageKey);
    schema.fields.forEach((field) => {
      const element = document.getElementById(field.domId);
      if (!element) return;
      element.value = String(record[field.key] ?? '');
    });
  };
  window.__deleteFourthSecurityRecord = (pageKey, index) => binder.deleteRecord(pageKey, index);
}

const tabIdByPageKey = {
  zone: 'security-zone-tab',
  conduit: 'security-conduit-tab',
  interconnect: 'security-interconnect-tab',
};

function syncDynamicOptions(store) {
  const zoneNames = (store.getState().zoneRecords ?? []).map((record) => record.name).filter(Boolean);
  const sceneNames = (store.getState().sceneRecords ?? []).map((record) => record.name).filter(Boolean);
  setSelectOptions('conduit-field-source', zoneNames.length ? zoneNames : ['未命名区域']);
  setSelectOptions('conduit-field-target', zoneNames.length ? zoneNames : ['未命名区域']);
  setSelectOptions('conduit-field-scene', sceneNames.length ? sceneNames : ['未命名业务']);
  setSelectOptions('interconnect-field-source', zoneNames.length ? zoneNames : ['未命名区域']);
  setSelectOptions('interconnect-field-target', zoneNames.length ? zoneNames : ['未命名区域']);
}

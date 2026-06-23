import { fourthBatchUpperPageSchema } from '../../schema/fourthBatchUpperPageSchema.js';
import { createDefaultRecord } from '../../store/domainModels.js';
import { createRecordPageBinder } from './createRecordPageBinder.js';
import { createTabbedRecordCoordinator } from './createTabbedRecordCoordinator.js';

export function bindFourthBatchUpperPages(store) {
  const coordinator = createTabbedRecordCoordinator({
    pageRootSelector: '#page-network-design',
    tabSelector: '.inner-tab[data-tab]',
    panelSelector: '.inner-panel',
    editorSelector: '.network-editor',
    activeTabId: 'network-topology-tab',
    editorVisibility: 'hidden',
  });

  const binder = createRecordPageBinder({
    store,
    schemaMap: fourthBatchUpperPageSchema,
    createDefaultRecord: (recordKey) => createDefaultRecord(recordKey),
    selectionMode: 'row',
    deleteButtonClass: 'upper-delete-button',
    onAfterSelection: ({ pageKey }) => {
      coordinator.sync(tabIdByPageKey[pageKey] || 'network-topology-tab');
    },
  });

  binder.ensureDefaults();
  coordinator.installTabs();
  binder.installAddButtons();
  binder.installFieldSync();
  binder.refreshAll();
  store.subscribe(() => binder.refreshAll());

  window.__setFourthUpperSelection = (pageKey, index) => {
    store.setSelection(pageKey, index);
    coordinator.sync(tabIdByPageKey[pageKey] || 'network-topology-tab');
    const schema = fourthBatchUpperPageSchema[pageKey];
    const records = store.getState()[schema.entityKey] ?? [];
    const record = records[index] ?? createDefaultRecord(pageKey);
    schema.fields.forEach((field) => {
      const element = document.getElementById(field.domId);
      if (!element) return;
      element.value = String(record[field.key] ?? '');
    });
  };
  window.__deleteFourthUpperRecord = (pageKey, index) => binder.deleteRecord(pageKey, index);
}

const tabIdByPageKey = {
  topology: 'network-topology-tab',
  layer: 'network-layer-tab',
  seg: 'network-seg-tab',
  performance: 'network-performance-tab',
  stability: 'network-stability-tab',
  redundancy: 'network-redundancy-tab',
};

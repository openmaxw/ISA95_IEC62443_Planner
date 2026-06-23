import { firstBatchPageSchema } from '../../schema/firstBatchPageSchema.js';
import { createDefaultRecord } from '../../store/domainModels.js';
import { createRecordPageBinder } from './createRecordPageBinder.js';

const entityKeyMap = {
  assets: 'asset',
};

export function bindFirstBatchPages(store) {
  const binder = createRecordPageBinder({
    store,
    schemaMap: firstBatchPageSchema,
    createDefaultRecord: (recordKey) => createDefaultRecord(recordKey),
    getPageRecordKey: (pageKey) => entityKeyMap[pageKey] || pageKey,
    selectionMode: 'row',
    deleteButtonClass: 'summary-delete-link',
  });

  binder.ensureDefaults();
  binder.installAddButtons();
  binder.installFieldSync();
  binder.refreshAll();
  store.subscribe(() => binder.refreshAll());

  window.__setFirstBatchSelection = (pageKey, index) => binder.selectRecord(pageKey, index);
  window.__deleteFirstBatchRecord = (pageKey, index) => binder.deleteRecord(pageKey, index);
}

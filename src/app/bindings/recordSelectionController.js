export function createRecordSelectionController({ store, pageKey, entityKey, summaryBodyId, getDefaultRecord, renderEditor }) {
  function getRecords() {
    return store.getState()[entityKey] ?? [];
  }

  function getSelectedIndex(length = getRecords().length) {
    const current = Number(store.getState().selections?.[pageKey] ?? 0);
    if (!Number.isFinite(current)) return 0;
    return Math.max(0, Math.min(current, Math.max(0, length - 1)));
  }

  function highlight(index) {
    const tbody = document.getElementById(summaryBodyId);
    if (!tbody) return;
    tbody.querySelectorAll('tr[data-record-index]').forEach((row) => {
      row.classList.toggle('active', Number(row.dataset.recordIndex) === index);
    });
  }

  function syncEditor() {
    const records = getRecords();
    const index = getSelectedIndex(records.length);
    renderEditor(records[index] ?? getDefaultRecord(), index, records);
    highlight(index);
  }

  function select(index) {
    store.setSelection(pageKey, index);
    syncEditor();
  }

  function afterRecordsPatched() {
    syncEditor();
  }

  function deleteAt(index) {
    const nextRecords = [...getRecords()];
    nextRecords.splice(index, 1);
    const fallback = nextRecords.length ? nextRecords : [getDefaultRecord()];
    store.patchEntity(entityKey, fallback);
    select(Math.max(0, Math.min(index, fallback.length - 1)));
  }

  function append() {
    const nextRecords = [...getRecords(), getDefaultRecord()];
    store.patchEntity(entityKey, nextRecords);
    select(nextRecords.length - 1);
  }

  return {
    getRecords,
    getSelectedIndex,
    select,
    deleteAt,
    append,
    syncEditor,
    afterRecordsPatched,
  };
}

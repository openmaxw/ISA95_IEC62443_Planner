export function createRecordPageBinder({
  store,
  schemaMap,
  createDefaultRecord,
  getPageRecordKey = (pageKey) => pageKey,
  onBeforeRefresh,
  onAfterFieldChange,
  onAfterSelection,
  forceSyncEditor,
  renderCell,
  selectionMode = 'button',
  selectButtonClass = 'record-select-button',
  deleteButtonClass = 'record-delete-button',
}) {
  function ensureDefaults() {
    Object.entries(schemaMap).forEach(([pageKey, schema]) => {
      const records = store.getState()[schema.entityKey];
      if (Array.isArray(records) && records.length > 0) return;
      store.patchEntity(schema.entityKey, [createDefaultRecord(getPageRecordKey(pageKey), pageKey)]);
    });
  }

  function installAddButtons() {
    Object.entries(schemaMap).forEach(([pageKey, schema]) => {
      const button = document.getElementById(schema.addButtonId);
      if (!button || button.dataset.bound === '1') return;
      button.dataset.bound = '1';
      button.addEventListener('click', () => {
        const records = [...(store.getState()[schema.entityKey] ?? [])];
        records.push(createDefaultRecord(getPageRecordKey(pageKey), pageKey));
        store.patchEntity(schema.entityKey, records);
        selectRecord(pageKey, records.length - 1);
      });
    });
  }

  function installFieldSync() {
    Object.entries(schemaMap).forEach(([pageKey, schema]) => {
      schema.fields.forEach((field) => {
        const element = document.getElementById(field.domId);
        if (!element || element.dataset.bound === '1') return;
        element.dataset.bound = '1';
        const handler = () => {
          const records = [...(store.getState()[schema.entityKey] ?? [])];
          const index = getSelectedIndex(pageKey, records.length);
          const record = { ...(records[index] ?? createDefaultRecord(getPageRecordKey(pageKey), pageKey)) };
          record[field.key] = element.value;
          records[index] = record;
          store.patchEntity(schema.entityKey, records);
          onAfterFieldChange?.({ pageKey, schema, field, records, index, store });
        };
        element.addEventListener('input', handler);
        element.addEventListener('change', handler);
      });
    });
  }

  function refreshAll() {
    onBeforeRefresh?.(store);
    Object.entries(schemaMap).forEach(([pageKey, schema]) => {
      const records = store.getState()[schema.entityKey] ?? [];
      renderSummary(pageKey, schema, records);
      renderEditor(pageKey, schema, records);
    });
  }

  function renderSummary(pageKey, schema, records) {
    const tbody = document.getElementById(schema.summaryBodyId);
    if (!tbody) return;
    const selectedIndex = getSelectedIndex(pageKey, records.length);
    tbody.innerHTML = records.map((record, index) => {
      const cells = schema.summaryColumns.map((column) => {
        const columnKey = typeof column === 'string' ? column : column.key;
        const content = renderCell ? renderCell({ pageKey, column: columnKey, record, index, columnMeta: column }) : escapeHtml(record[columnKey] ?? '');
        return `<td>${content}</td>`;
      }).join('');
      const active = index === selectedIndex ? ' class="selectable-row active"' : ' class="selectable-row"';
      const selectAction = selectionMode === 'button'
        ? `<button type="button" class="action-link ${selectButtonClass}" data-page-key="${pageKey}" data-record-index="${index}">选择</button> `
        : '';
      return `<tr data-record-index="${index}"${active}>${cells}<td>${selectAction}<button type="button" class="action-link ${deleteButtonClass}" data-page-key="${pageKey}" data-record-index="${index}">删除</button></td></tr>`;
    }).join('');

    if (selectionMode === 'row') {
      tbody.querySelectorAll('tr[data-record-index]').forEach((row) => {
        row.addEventListener('click', (event) => {
          const target = event.target instanceof Element ? event.target : null;
          if (target?.closest(`.${deleteButtonClass}`)) return;
          selectRecord(pageKey, Number(row.dataset.recordIndex));
        });
      });
    }

    tbody.querySelectorAll(`.${selectButtonClass}`).forEach((button) => {
      button.addEventListener('click', () => {
        selectRecord(button.dataset.pageKey, Number(button.dataset.recordIndex));
      });
    });

    tbody.querySelectorAll(`.${deleteButtonClass}`).forEach((button) => {
      button.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        deleteRecord(button.dataset.pageKey, Number(button.dataset.recordIndex));
      });
    });
  }

  function renderEditor(pageKey, schema, records) {
    const index = getSelectedIndex(pageKey, records.length);
    const record = records[index] ?? createDefaultRecord(getPageRecordKey(pageKey), pageKey);
    let mutated = false;
    const nextRecord = { ...record };
    schema.fields.forEach((field) => {
      const element = document.getElementById(field.domId);
      if (!element) return;
      let nextValue = String(record[field.key] ?? '');
      const optionValues = field.meta?.options || (element.tagName === 'SELECT' ? Array.from(element.options).map((option) => option.value) : []);
      if (element.tagName === 'SELECT') {
        syncSelectOptions(element, optionValues);
        const options = Array.from(element.options).map((option) => option.value);
        if (options.length > 0 && !options.includes(nextValue)) {
          nextValue = options[0];
          if ((record[field.key] ?? '') !== nextValue) {
            nextRecord[field.key] = nextValue;
            mutated = true;
          }
        }
      }
      if (element.value !== nextValue) element.value = nextValue;
    });
    if (mutated && records[index]) {
      const updated = [...records];
      updated[index] = nextRecord;
      store.patchEntity(schema.entityKey, updated);
    }
  }

  function selectRecord(pageKey, index) {
    store.setSelection(pageKey, index);
    onAfterSelection?.({ pageKey, index, store });
    onBeforeRefresh?.(store);
    const schema = schemaMap[pageKey];
    if (!schema) return;
    const records = store.getState()[schema.entityKey] ?? [];
    renderSummary(pageKey, schema, records);
    renderEditor(pageKey, schema, records);
    forceSyncEditor?.({ pageKey, index, schema, records, store });
  }

  function deleteRecord(pageKey, index) {
    const schema = schemaMap[pageKey];
    if (!schema) return;
    const current = [...(store.getState()[schema.entityKey] ?? [])];
    current.splice(index, 1);
    const fallback = current.length ? current : [createDefaultRecord(getPageRecordKey(pageKey), pageKey)];
    store.patchEntity(schema.entityKey, fallback);
    selectRecord(pageKey, Math.max(0, Math.min(index, fallback.length - 1)));
  }

  function getSelectedIndex(pageKey, length) {
    const current = Number(store.getState().selections?.[pageKey] ?? 0);
    if (!Number.isFinite(current)) return 0;
    return Math.max(0, Math.min(current, Math.max(0, length - 1)));
  }

  return {
    ensureDefaults,
    installAddButtons,
    installFieldSync,
    refreshAll,
    selectRecord,
    deleteRecord,
    getSelectedIndex,
  };
}

function syncSelectOptions(element, options) {
  if (!Array.isArray(options) || options.length === 0) return;
  const current = Array.from(element.options).map((option) => option.value);
  if (current.length === options.length && current.every((value, index) => value === options[index])) return;
  element.innerHTML = options.map((option) => `<option>${escapeHtml(option)}</option>`).join('');
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

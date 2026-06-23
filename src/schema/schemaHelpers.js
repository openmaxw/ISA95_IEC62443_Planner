import { getFieldMeta } from './fieldDictionary.js';

export function defineRecordPageSchema(pageKey, config) {
  const entityKey = config.modelKey || pageKey;
  const summaryColumns = (config.summaryColumns || []).map((columnKey) => ({
    key: columnKey,
    label: getFieldMeta(entityKey, columnKey)?.label || columnKey,
  }));
  const fields = (config.fields || []).map((field) => ({
    ...field,
    meta: getFieldMeta(entityKey, field.key),
  }));
  return {
    pageKey,
    modelKey: entityKey,
    title: config.title || pageKey,
    summaryTitle: config.summaryTitle || '记录表',
    editorTitle: config.editorTitle || '当前记录编辑区',
    entityKey: config.entityKey,
    summaryBodyId: config.summaryBodyId,
    addButtonId: config.addButtonId,
    summaryColumns,
    fields,
  };
}

export function defineRecordPageSchemaMap(schemaMap) {
  return Object.fromEntries(
    Object.entries(schemaMap).map(([pageKey, config]) => [pageKey, defineRecordPageSchema(pageKey, config)]),
  );
}

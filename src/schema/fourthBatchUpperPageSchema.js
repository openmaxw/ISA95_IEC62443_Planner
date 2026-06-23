import { defineRecordPageSchemaMap } from './schemaHelpers.js';

const fourthBatchUpperPageSchemaBase = {
  topology: {
    entityKey: 'topologyRecords',
    summaryBodyId: 'topology-summary-body',
    addButtonId: 'topology-add-btn',
    summaryColumns: ['object', 'type', 'backbone', 'access'],
    fields: [
      { domId: 'topology-field-object', key: 'object' },
      { domId: 'topology-field-type', key: 'type' },
      { domId: 'topology-field-backbone', key: 'backbone' },
      { domId: 'topology-field-access', key: 'access' },
      { domId: 'topology-field-scope', key: 'scope' },
      { domId: 'topology-field-basis', key: 'basis' },
      { domId: 'topology-field-tech', key: 'tech' },
      { domId: 'topology-field-note', key: 'note' },
    ],
  },
  layer: {
    entityKey: 'layerRecords',
    summaryBodyId: 'layer-summary-body',
    addButtonId: 'layer-add-btn',
    summaryColumns: ['object', 'mode', 'structure', 'scope'],
    fields: [
      { domId: 'layer-field-object', key: 'object' },
      { domId: 'layer-field-mode', key: 'mode' },
      { domId: 'layer-field-structure', key: 'structure' },
      { domId: 'layer-field-policy', key: 'policy' },
      { domId: 'layer-field-scope', key: 'scope' },
      { domId: 'layer-field-note', key: 'note' },
    ],
  },
  seg: {
    entityKey: 'segRecords',
    summaryBodyId: 'seg-summary-body',
    addButtonId: 'seg-add-btn',
    summaryColumns: ['object', 'purpose', 'range', 'margin'],
    fields: [
      { domId: 'seg-field-object', key: 'object' },
      { domId: 'seg-field-purpose', key: 'purpose' },
      { domId: 'seg-field-range', key: 'range' },
      { domId: 'seg-field-margin', key: 'margin' },
      { domId: 'seg-field-note', key: 'note' },
    ],
  },
  performance: {
    entityKey: 'performanceRecords',
    summaryBodyId: 'performance-summary-body',
    addButtonId: 'performance-add-btn',
    summaryColumns: ['object', 'latency', 'bandwidth', 'clock'],
    fields: [
      { domId: 'performance-field-object', key: 'object' },
      { domId: 'performance-field-latency', key: 'latency' },
      { domId: 'performance-field-bandwidth', key: 'bandwidth' },
      { domId: 'performance-field-clock', key: 'clock' },
      { domId: 'performance-field-measure', key: 'measure' },
      { domId: 'performance-field-note', key: 'note' },
    ],
  },
  stability: {
    entityKey: 'stabilityRecords',
    summaryBodyId: 'stability-summary-body',
    addButtonId: 'stability-add-btn',
    summaryColumns: ['object', 'target', 'risk', 'measure'],
    fields: [
      { domId: 'stability-field-object', key: 'object' },
      { domId: 'stability-field-target', key: 'target' },
      { domId: 'stability-field-risk', key: 'risk' },
      { domId: 'stability-field-measure', key: 'measure' },
      { domId: 'stability-field-note', key: 'note' },
    ],
  },
  redundancy: {
    entityKey: 'redundancyRecords',
    summaryBodyId: 'redundancy-summary-body',
    addButtonId: 'redundancy-add-btn',
    summaryColumns: ['object', 'target', 'mode', 'switch'],
    fields: [
      { domId: 'redundancy-field-object', key: 'object' },
      { domId: 'redundancy-field-target', key: 'target' },
      { domId: 'redundancy-field-mode', key: 'mode' },
      { domId: 'redundancy-field-switch', key: 'switch' },
      { domId: 'redundancy-field-note', key: 'note' },
    ],
  },
};

export const fourthBatchUpperPageSchema = defineRecordPageSchemaMap(fourthBatchUpperPageSchemaBase);

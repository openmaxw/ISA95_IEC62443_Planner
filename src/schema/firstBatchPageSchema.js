import { defineRecordPageSchemaMap } from './schemaHelpers.js';

const firstBatchPageSchemaBase = {
  project: {
    entityKey: 'projectRecords',
    summaryBodyId: 'project-summary-body',
    addButtonId: 'project-add-btn',
    summaryColumns: ['name', 'customer', 'industry', 'scope', 'goal'],
    fields: [
      { domId: 'project-field-name', key: 'name' },
      { domId: 'project-field-customer', key: 'customer' },
      { domId: 'project-field-industry', key: 'industry' },
      { domId: 'project-field-scope', key: 'scope' },
      { domId: 'project-field-goal', key: 'goal' },
      { domId: 'project-field-delivery', key: 'delivery' },
      { domId: 'project-field-owner', key: 'owner' },
      { domId: 'project-field-confirm-status', key: 'confirmStatus' },
    ],
  },
  overview: {
    entityKey: 'overviewRecords',
    summaryBodyId: 'overview-summary-body',
    addButtonId: 'overview-add-btn',
    summaryColumns: ['name', 'space', 'distribution', 'cross', 'scale'],
    fields: [
      { domId: 'overview-field-name', key: 'name' },
      { domId: 'overview-field-space', key: 'space' },
      { domId: 'overview-field-distribution', key: 'distribution' },
      { domId: 'overview-field-cross', key: 'cross' },
      { domId: 'overview-field-scale', key: 'scale' },
    ],
  },
  scene: {
    entityKey: 'sceneRecords',
    summaryBodyId: 'scene-summary-body',
    addButtonId: 'scene-add-btn',
    summaryColumns: ['name', 'mode', 'source', 'target', 'purpose', 'medium', 'continuity'],
    fields: [
      { domId: 'scene-field-name', key: 'name' },
      { domId: 'scene-field-mode', key: 'mode' },
      { domId: 'scene-field-source', key: 'source' },
      { domId: 'scene-field-target', key: 'target' },
      { domId: 'scene-field-purpose', key: 'purpose' },
      { domId: 'scene-field-medium', key: 'medium' },
      { domId: 'scene-field-continuity', key: 'continuity' },
      { domId: 'scene-field-note', key: 'note' },
    ],
  },
  assets: {
    modelKey: 'asset',
    entityKey: 'assetRecords',
    summaryBodyId: 'asset-summary-body',
    addButtonId: 'asset-add-btn',
    summaryColumns: ['name', 'type', 'system', 'location', 'level'],
    fields: [
      { domId: 'asset-field-name', key: 'name' },
      { domId: 'asset-field-type', key: 'type' },
      { domId: 'asset-field-system', key: 'system' },
      { domId: 'asset-field-location', key: 'location' },
      { domId: 'asset-field-level', key: 'level' },
      { domId: 'asset-field-status', key: 'status' },
      { domId: 'asset-field-access', key: 'access' },
      { domId: 'asset-field-criticality', key: 'criticality' },
      { domId: 'asset-field-note', key: 'note' },
    ],
  },
};

export const firstBatchPageSchema = defineRecordPageSchemaMap(firstBatchPageSchemaBase);

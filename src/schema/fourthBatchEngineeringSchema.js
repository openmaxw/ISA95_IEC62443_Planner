import { defineRecordPageSchemaMap } from './schemaHelpers.js';

const fourthBatchEngineeringSchemaBase = {
  access: {
    entityKey: 'accessRecords',
    summaryBodyId: 'access-summary-body',
    addButtonId: 'access-add-btn',
    summaryColumns: ['object', 'type', 'scope', 'limit'],
    fields: [
      { domId: 'access-field-object', key: 'object' },
      { domId: 'access-field-type', key: 'type' },
      { domId: 'access-field-scope', key: 'scope' },
      { domId: 'access-field-limit', key: 'limit' },
      { domId: 'access-field-reason', key: 'reason' },
      { domId: 'access-field-note', key: 'note' },
    ],
  },
  selection: {
    entityKey: 'selectionRecords',
    summaryBodyId: 'selection-summary-body',
    addButtonId: 'selection-add-btn',
    summaryColumns: ['object', 'demand', 'result', 'reason'],
    fields: [
      { domId: 'selection-field-object', key: 'object' },
      { domId: 'selection-field-demand', key: 'demand' },
      { domId: 'selection-field-capability', key: 'capability' },
      { domId: 'selection-field-result', key: 'result' },
      { domId: 'selection-field-reason', key: 'reason' },
      { domId: 'selection-field-note', key: 'note' },
    ],
  },
  deployment: {
    entityKey: 'deploymentRecords',
    summaryBodyId: 'deployment-summary-body',
    addButtonId: 'deployment-add-btn',
    summaryColumns: ['object', 'location', 'install', 'requirement'],
    fields: [
      { domId: 'deployment-field-object', key: 'object' },
      { domId: 'deployment-field-location', key: 'location' },
      { domId: 'deployment-field-install', key: 'install' },
      { domId: 'deployment-field-cabling', key: 'cabling' },
      { domId: 'deployment-field-requirement', key: 'requirement' },
      { domId: 'deployment-field-note', key: 'note' },
    ],
  },
  link: {
    entityKey: 'linkRecords',
    summaryBodyId: 'link-summary-body',
    addButtonId: 'link-add-btn',
    summaryColumns: ['source', 'target', 'type', 'role', 'redundant'],
    fields: [
      { domId: 'link-field-source', key: 'source' },
      { domId: 'link-field-target', key: 'target' },
      { domId: 'link-field-scene', key: 'scene' },
      { domId: 'link-field-type', key: 'type' },
      { domId: 'link-field-role', key: 'role' },
      { domId: 'link-field-redundant', key: 'redundant' },
      { domId: 'link-field-source-location', key: 'sourceLocation' },
      { domId: 'link-field-target-location', key: 'targetLocation' },
      { domId: 'link-field-medium', key: 'medium' },
      { domId: 'link-field-note', key: 'note' },
    ],
  },
};

export const fourthBatchEngineeringSchema = defineRecordPageSchemaMap(fourthBatchEngineeringSchemaBase);

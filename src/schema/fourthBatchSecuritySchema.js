import { defineRecordPageSchemaMap } from './schemaHelpers.js';

const fourthBatchSecuritySchemaBase = {
  zone: {
    entityKey: 'zoneRecords',
    summaryBodyId: 'zone-summary-body',
    addButtonId: 'zone-add-btn',
    summaryColumns: ['name', 'type', 'object', 'main', 'level'],
    fields: [
      { domId: 'zone-field-name', key: 'name' },
      { domId: 'zone-field-type', key: 'type' },
      { domId: 'zone-field-object', key: 'object' },
      { domId: 'zone-field-main', key: 'main' },
      { domId: 'zone-field-support', key: 'support' },
      { domId: 'zone-field-legacy', key: 'legacy' },
      { domId: 'zone-field-level', key: 'level' },
      { domId: 'zone-field-boundary-role', key: 'boundaryRole' },
      { domId: 'zone-field-scope', key: 'scope' },
      { domId: 'zone-field-note', key: 'note' },
    ],
  },
  conduit: {
    entityKey: 'conduitRecords',
    summaryBodyId: 'conduit-summary-body',
    addButtonId: 'conduit-add-btn',
    summaryColumns: ['source', 'target', 'purpose', 'direction', 'control'],
    fields: [
      { domId: 'conduit-field-source', key: 'source' },
      { domId: 'conduit-field-target', key: 'target' },
      { domId: 'conduit-field-scene', key: 'scene' },
      { domId: 'conduit-field-purpose', key: 'purpose' },
      { domId: 'conduit-field-direction', key: 'direction' },
      { domId: 'conduit-field-medium', key: 'medium' },
      { domId: 'conduit-field-control', key: 'control' },
      { domId: 'conduit-field-delay', key: 'delay' },
      { domId: 'conduit-field-criticality', key: 'criticality' },
      { domId: 'conduit-field-note', key: 'note' },
    ],
  },
  interconnect: {
    entityKey: 'interconnectRecords',
    summaryBodyId: 'interconnect-summary-body',
    addButtonId: 'interconnect-add-btn',
    summaryColumns: ['source', 'target', 'structure', 'boundary', 'control'],
    fields: [
      { domId: 'interconnect-field-source', key: 'source' },
      { domId: 'interconnect-field-target', key: 'target' },
      { domId: 'interconnect-field-structure', key: 'structure' },
      { domId: 'interconnect-field-boundary', key: 'boundary' },
      { domId: 'interconnect-field-control', key: 'control' },
      { domId: 'interconnect-field-note', key: 'note' },
    ],
  },
};

export const fourthBatchSecuritySchema = defineRecordPageSchemaMap(fourthBatchSecuritySchemaBase);

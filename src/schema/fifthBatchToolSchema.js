import { defineRecordPageSchemaMap } from './schemaHelpers.js';

const fifthBatchToolSchemaBase = {
  delay: {
    entityKey: 'delayRecords',
    summaryBodyId: 'delay-summary-body',
    addButtonId: 'delay-add-btn',
    summaryColumns: ['name', 'length', 'medium', 'hops', 'risk'],
    fields: [
      { domId: 'delay-field-name', key: 'name' },
      { domId: 'delay-field-length', key: 'length' },
      { domId: 'delay-field-medium', key: 'medium' },
      { domId: 'delay-field-hops', key: 'hops' },
      { domId: 'delay-field-boundary', key: 'boundary' },
      { domId: 'delay-field-dmz', key: 'dmz' },
      { domId: 'delay-field-demand', key: 'demand' },
      { domId: 'delay-field-risk', key: 'risk' },
      { domId: 'delay-field-result', key: 'result' },
    ],
  },
  perf: {
    entityKey: 'perfRecords',
    summaryBodyId: 'perf-summary-body',
    addButtonId: 'perf-add-btn',
    summaryColumns: ['object', 'type', 'load', 'bandwidth', 'risk'],
    fields: [
      { domId: 'perf-field-object', key: 'object' },
      { domId: 'perf-field-type', key: 'type' },
      { domId: 'perf-field-load', key: 'load' },
      { domId: 'perf-field-bandwidth', key: 'bandwidth' },
      { domId: 'perf-field-path', key: 'path' },
      { domId: 'perf-field-risk', key: 'risk' },
      { domId: 'perf-field-result', key: 'result' },
    ],
  },
  planningRule: {
    entityKey: 'planningRuleRecords',
    summaryBodyId: 'planning-rule-summary-body',
    addButtonId: 'planning-rule-add-btn',
    summaryColumns: ['name', 'domain', 'trigger', 'recommend', 'impact'],
    fields: [
      { domId: 'planning-rule-field-name', key: 'name' },
      { domId: 'planning-rule-field-domain', key: 'domain' },
      { domId: 'planning-rule-field-trigger', key: 'trigger' },
      { domId: 'planning-rule-field-scene', key: 'scene' },
      { domId: 'planning-rule-field-recommend', key: 'recommend' },
      { domId: 'planning-rule-field-avoid', key: 'avoid' },
      { domId: 'planning-rule-field-reason', key: 'reason' },
      { domId: 'planning-rule-field-impact', key: 'impact' },
      { domId: 'planning-rule-field-example', key: 'example' },
      { domId: 'planning-rule-field-note', key: 'note' },
    ],
  },
};

export const fifthBatchToolSchema = defineRecordPageSchemaMap(fifthBatchToolSchemaBase);

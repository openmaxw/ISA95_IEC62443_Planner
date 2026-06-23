import { defineRecordPageSchemaMap } from './schemaHelpers.js';

const techSelectionSchemaBase = {
  techSelection: {
    entityKey: 'techSelectionRecords',
    summaryBodyId: 'tech-selection-summary-body',
    addButtonId: 'tech-selection-add-btn',
    summaryColumns: ['name', 'scopeType', 'scopeTarget', 'category', 'technology', 'goal'],
    fields: [
      { domId: 'tech-selection-field-name', key: 'name' },
      { domId: 'tech-selection-field-category', key: 'category' },
      { domId: 'tech-selection-field-technology', key: 'technology' },
      { domId: 'tech-selection-field-scope-type', key: 'scopeType' },
      { domId: 'tech-selection-field-scope-target', key: 'scopeTarget' },
      { domId: 'tech-selection-field-scope-note', key: 'scopeNote' },
      { domId: 'tech-selection-field-goal', key: 'goal' },
      { domId: 'tech-selection-field-reason', key: 'reason' },
      { domId: 'tech-selection-field-alternative', key: 'alternative' },
      { domId: 'tech-selection-field-alternative-reason', key: 'alternativeReason' },
      { domId: 'tech-selection-field-constraint', key: 'constraint' },
      { domId: 'tech-selection-field-confirm-status', key: 'confirmStatus' },
      { domId: 'tech-selection-field-note', key: 'note' },
    ],
  },
};

export const techSelectionSchema = defineRecordPageSchemaMap(techSelectionSchemaBase);

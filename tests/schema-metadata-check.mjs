import { firstBatchPageSchema } from '../src/schema/firstBatchPageSchema.js';
import { thirdBatchPageSchema } from '../src/schema/thirdBatchPageSchema.js';
import { fourthBatchSecuritySchema } from '../src/schema/fourthBatchSecuritySchema.js';
import { fourthBatchUpperPageSchema } from '../src/schema/fourthBatchUpperPageSchema.js';
import { fourthBatchEngineeringSchema } from '../src/schema/fourthBatchEngineeringSchema.js';
import { fifthBatchToolSchema } from '../src/schema/fifthBatchToolSchema.js';
import { techSelectionSchema } from '../src/schema/techSelectionSchema.js';

const maps = [
  firstBatchPageSchema,
  thirdBatchPageSchema,
  fourthBatchSecuritySchema,
  fourthBatchUpperPageSchema,
  fourthBatchEngineeringSchema,
  fifthBatchToolSchema,
  techSelectionSchema,
];

for (const map of maps) {
  for (const [pageKey, schema] of Object.entries(map)) {
    if (!schema.pageKey || !schema.modelKey || !schema.title) {
      throw new Error(`${pageKey} missing enhanced schema keys`);
    }
    for (const column of schema.summaryColumns) {
      if (typeof column === 'string' || !column.key || !('label' in column)) {
        throw new Error(`${pageKey} summary column not normalized`);
      }
    }
    for (const field of schema.fields) {
      if (!field.meta || field.meta.key !== field.key) {
        throw new Error(`${pageKey}.${field.key} missing field metadata`);
      }
    }
  }
}

console.log('schema metadata OK');

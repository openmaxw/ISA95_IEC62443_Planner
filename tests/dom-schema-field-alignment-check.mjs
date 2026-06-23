import { readFileSync } from 'node:fs';
import { fieldDictionary } from '../src/schema/fieldDictionary.js';
import { firstBatchPageSchema } from '../src/schema/firstBatchPageSchema.js';
import { thirdBatchPageSchema } from '../src/schema/thirdBatchPageSchema.js';
import { fourthBatchSecuritySchema } from '../src/schema/fourthBatchSecuritySchema.js';
import { fourthBatchUpperPageSchema } from '../src/schema/fourthBatchUpperPageSchema.js';
import { fourthBatchEngineeringSchema } from '../src/schema/fourthBatchEngineeringSchema.js';
import { fifthBatchToolSchema } from '../src/schema/fifthBatchToolSchema.js';
import { techSelectionSchema } from '../src/schema/techSelectionSchema.js';

const html = readFileSync(new URL('../src/app/prototype-body.html', import.meta.url), 'utf8');
const allSchema = {
  ...firstBatchPageSchema,
  ...thirdBatchPageSchema,
  ...fourthBatchSecuritySchema,
  ...fourthBatchUpperPageSchema,
  ...fourthBatchEngineeringSchema,
  ...fifthBatchToolSchema,
  ...techSelectionSchema,
};

for (const [pageKey, schema] of Object.entries(allSchema)) {
  const fieldKeys = new Set((fieldDictionary[schema.modelKey] || []).map((field) => field.key));
  for (const field of schema.fields) {
    if (!html.includes(`id="${field.domId}"`)) {
      throw new Error(`${pageKey}: missing DOM element ${field.domId}`);
    }
    if (!fieldKeys.has(field.key)) {
      throw new Error(`${pageKey}: schema field ${field.key} missing in field dictionary ${schema.modelKey}`);
    }
  }
}

console.log('dom schema field alignment OK');

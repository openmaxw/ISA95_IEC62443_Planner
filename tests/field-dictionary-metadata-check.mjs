import { fieldDictionary } from '../src/schema/fieldDictionary.js';

for (const [entityKey, fields] of Object.entries(fieldDictionary)) {
  if (!Array.isArray(fields) || fields.length === 0) {
    throw new Error(`${entityKey} has no field definitions`);
  }
  for (const field of fields) {
    for (const key of ['key', 'label', 'type', 'defaultValue', 'summary', 'affectsOutputs', 'affectsRules']) {
      if (!(key in field)) {
        throw new Error(`${entityKey}.${field.key} missing ${key}`);
      }
    }
  }
}
console.log('field dictionary metadata OK');

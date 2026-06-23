import { caseTemplates } from '../src/templates/caseTemplates.js';
import { normalizeCaseTemplate } from '../src/templates/normalizeCaseTemplate.js';
import { fieldDictionary } from '../src/schema/fieldDictionary.js';

for (const [name, template] of Object.entries(caseTemplates)) {
  const normalized = normalizeCaseTemplate(template, fieldDictionary);
  for (const [stateKey, records] of Object.entries(normalized)) {
    if (!stateKey.endsWith('Records') || !Array.isArray(records)) continue;
    const entityKey = stateKey.replace(/Records$/, '');
    const fieldKeys = new Set((fieldDictionary[entityKey] || []).map((field) => field.key));
    for (const record of records) {
      for (const key of Object.keys(record)) {
        if (!fieldKeys.has(key)) {
          throw new Error(`${name}: ${stateKey}.${key} not in field dictionary`);
        }
      }
    }
  }
}

console.log('template model alignment OK');

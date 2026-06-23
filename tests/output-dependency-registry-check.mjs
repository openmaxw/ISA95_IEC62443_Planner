import { fieldDictionary } from '../src/schema/fieldDictionary.js';
import { outputDependencyRegistry } from '../src/output/outputDependencyRegistry.js';

for (const [outputKey, config] of Object.entries(outputDependencyRegistry)) {
  if (!config.label || !config.entities) {
    throw new Error(`${outputKey} missing config`);
  }
  for (const [entityKey, fields] of Object.entries(config.entities)) {
    const available = new Set((fieldDictionary[entityKey] || []).map((field) => field.key));
    for (const field of fields) {
      if (!available.has(field)) {
        throw new Error(`${outputKey} depends on missing field ${entityKey}.${field}`);
      }
    }
  }
}
console.log('output dependency registry OK');

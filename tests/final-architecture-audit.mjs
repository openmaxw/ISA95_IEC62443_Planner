import { fieldDictionary } from '../src/schema/fieldDictionary.js';
import { outputDependencyRegistry } from '../src/output/outputDependencyRegistry.js';
import { moduleRegistry } from '../src/app/moduleRegistry.js';

if (!Object.keys(fieldDictionary).length) throw new Error('field dictionary missing');
if (!Object.keys(outputDependencyRegistry).length) throw new Error('output dependency registry missing');
if (!moduleRegistry.standardRecordPages.length) throw new Error('module registry standard pages missing');
if (!Object.keys(moduleRegistry.specialModules).length) throw new Error('module registry special modules missing');

const missingOutputFlags = [];
for (const [entityKey, fields] of Object.entries(fieldDictionary)) {
  for (const field of fields) {
    if (!Array.isArray(field.affectsOutputs)) {
      missingOutputFlags.push(`${entityKey}.${field.key}`);
    }
  }
}
if (missingOutputFlags.length) {
  throw new Error(`fields missing affectsOutputs: ${missingOutputFlags.join(', ')}`);
}

console.log('final architecture audit OK');

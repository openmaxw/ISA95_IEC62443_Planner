import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('../src/app/bindings/fifthBatchToolBinding.js', import.meta.url), 'utf8');

if (!source.includes('store.patchUi({ activePlanningRuleTab: nextTabId })')) {
  throw new Error('planning rule tab state patch missing');
}

if (!source.includes('function refreshPlanningRuleView(store)')) {
  throw new Error('planning rule dedicated refresh missing');
}

if (source.includes('createTabbedRecordCoordinator')) {
  throw new Error('legacy tab coordinator should not drive planning rule page');
}

if (!source.includes('Object.entries(fifthBatchToolSchema).filter(([pageKey]) => pageKey !== \'planningRule\')')) {
  throw new Error('planning rule should be excluded from generic binder schema');
}

console.log('planning rule dedicated binding OK');

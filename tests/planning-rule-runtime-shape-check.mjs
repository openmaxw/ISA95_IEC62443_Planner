import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('../src/app/bindings/fifthBatchToolBinding.js', import.meta.url), 'utf8');

for (const snippet of [
  "let activeTabId = 'planning-rules-topology-tab'",
  'function getVisibleIndexes()',
  'normalizeCategory(record)',
  "summaryBody.addEventListener('click'",
  "tab.addEventListener('click'",
  'loadVisibleRecord(0)',
]) {
  if (!source.includes(snippet)) {
    throw new Error(`missing snippet: ${snippet}`);
  }
}

console.log('planning rule runtime shape OK');

import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('../src/app/bindings/outputAndPersistenceBinding.js', import.meta.url), 'utf8');

for (const snippet of [
  'installCopyActions();',
  "document.querySelectorAll('[data-copy-target]')",
  'navigator.clipboard.writeText',
  "button.textContent = '已复制'",
]) {
  if (!source.includes(snippet)) {
    throw new Error(`missing snippet: ${snippet}`);
  }
}

console.log('copy action binding OK');

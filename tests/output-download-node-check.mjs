import { readFileSync } from 'node:fs';

const text = readFileSync('./src/app/bindings/outputAndPersistenceBinding.js', 'utf8');
for (const required of [
  "downloadMarkdown('应用概要.md'",
  "downloadMarkdown('设计概要.md'",
  "downloadMarkdown('IP规划.md'",
  'function downloadMarkdown(',
  'link.download = filename',
]) {
  if (!text.includes(required)) throw new Error(`missing: ${required}`);
}
console.log('output download binding OK');

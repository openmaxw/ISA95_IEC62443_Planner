import { readFileSync } from 'node:fs';
const text = readFileSync('./src/app/bindings/outputAndPersistenceBinding.js', 'utf8');
if (!text.includes('function renderIpTablePreview(')) throw new Error('missing renderIpTablePreview');
if (!text.includes('IP规划表')) throw new Error('ip page preview not table style');
if (!text.includes("downloadMarkdown('IP规划.md', buildIpMarkdown(store.getState())")) throw new Error('ip download not using prompt markdown');
console.log('ip page preview OK');

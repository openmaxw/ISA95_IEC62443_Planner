import { readFileSync } from 'node:fs';
const text = readFileSync('./src/app/bindings/outputAndPersistenceBinding.js', 'utf8');
if (!text.includes('function markdownToHtml(')) throw new Error('missing markdownToHtml');
if (!text.includes("appPreview.innerHTML = markdownToHtml(buildAppMarkdown(state))")) throw new Error('app preview still plain text');
if (!text.includes("designPreview.innerHTML = markdownToHtml(buildDesignMarkdown(state))")) throw new Error('design preview still plain text');
console.log('output preview rendering OK');

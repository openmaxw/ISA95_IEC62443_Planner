import { caseTemplates } from '../src/templates/caseTemplates.js';
import { normalizeCaseTemplate } from '../src/templates/normalizeCaseTemplate.js';
import { fieldDictionary } from '../src/schema/fieldDictionary.js';
import { buildAppMarkdown, buildDesignMarkdown, buildTopoPrompt, buildIpMarkdown } from '../src/output/outputBuilders.js';

for (const [name, template] of Object.entries(caseTemplates)) {
  const state = normalizeCaseTemplate(template, fieldDictionary);
  const app = buildAppMarkdown(state);
  const design = buildDesignMarkdown(state);
  const topo = buildTopoPrompt(state);
  const ip = buildIpMarkdown(state);
  if (!app || !design || !topo || !ip) throw new Error(`${name} outputs empty`);
  if (!app.includes(state.projectRecords[0].name)) throw new Error(`${name} app missing project name`);
  if (!design.includes('技术选择')) throw new Error(`${name} design missing tech section`);
  if (!topo.includes('区域')) throw new Error(`${name} topo missing region text`);
  if (!ip.includes('请基于本项目前序调研与设计结果')) throw new Error(`${name} ip prompt malformed`);
  if (!ip.includes('## 4. 输出格式要求')) throw new Error(`${name} ip prompt missing output format`);
  console.log(name, 'OK');
}

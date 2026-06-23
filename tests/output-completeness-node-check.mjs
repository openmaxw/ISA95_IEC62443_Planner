import { caseTemplates } from '../src/templates/caseTemplates.js';
import { normalizeCaseTemplate } from '../src/templates/normalizeCaseTemplate.js';
import { createInitialDomainState } from '../src/store/domainModels.js';
import { buildAppMarkdown, buildDesignMarkdown, buildTopoPrompt, buildIpMarkdown } from '../src/output/outputBuilders.js';

for (const key of ['mes', 'fmcs', 'field']) {
  const state = { ...createInitialDomainState(), ...normalizeCaseTemplate(caseTemplates[key]) };
  const app = buildAppMarkdown(state);
  const design = buildDesignMarkdown(state);
  const topo = buildTopoPrompt(state);
  const ip = buildIpMarkdown(state);

  for (const section of ['## 1.', '## 2.', '## 3.', '## 4.']) {
    if (!design.includes(section) && !app.includes(section)) {
      throw new Error(`${key} missing structured sections ${section}`);
    }
  }
  if (!app.includes('后续设计要求')) throw new Error(`${key} app missing action section`);
  if (!design.includes('工程设计结果')) throw new Error(`${key} design missing engineering section`);
  if (!design.includes('## 6. 交付建议')) throw new Error(`${key} design missing delivery section`);
  if (!topo.includes('区域划分')) throw new Error(`${key} topo missing zone summary`);
  if (!ip.includes('## 3. 地址与分段依据')) throw new Error(`${key} ip missing address basis section`);
  if (!ip.includes('## 6. 额外要求')) throw new Error(`${key} ip missing extra requirement section`);
  if (!ip.includes('## 5. 规划原则')) throw new Error(`${key} ip missing planning rules section`);
}
console.log('output completeness OK');

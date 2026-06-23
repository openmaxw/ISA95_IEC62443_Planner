import { writeFileSync, mkdirSync } from 'node:fs';
import { caseTemplates } from '../src/templates/caseTemplates.js';
import { normalizeCaseTemplate } from '../src/templates/normalizeCaseTemplate.js';
import { createInitialDomainState } from '../src/store/domainModels.js';
import { buildAppMarkdown, buildDesignMarkdown, buildTopoPrompt, buildIpMarkdown } from '../src/output/outputBuilders.js';

mkdirSync('./docs/output-samples', { recursive: true });
for (const key of ['mes', 'fmcs', 'field']) {
  const state = { ...createInitialDomainState(), ...normalizeCaseTemplate(caseTemplates[key]) };
  const content = [
    `# ${key} 输出样例审计`,
    '',
    '## 应用概要',
    buildAppMarkdown(state),
    '',
    '## 设计概要',
    buildDesignMarkdown(state),
    '',
    '## 网络拓扑提示词',
    buildTopoPrompt(state),
    '',
    '## IP规划提示词',
    buildIpMarkdown(state),
    '',
  ].join('\n');
  writeFileSync(`./docs/output-samples/${key}.md`, content);
}
console.log('generated docs/output-samples');

import { caseTemplates } from '../src/templates/caseTemplates.js';
import { normalizeCaseTemplate } from '../src/templates/normalizeCaseTemplate.js';
import { createInitialDomainState } from '../src/store/domainModels.js';
import { buildAppMarkdown, buildDesignMarkdown, buildTopoPrompt, buildIpMarkdown } from '../src/output/outputBuilders.js';

for (const key of ['mes','fmcs','field']) {
  const currentState = createInitialDomainState();
  const normalized = normalizeCaseTemplate(caseTemplates[key]);
  const next = { ...currentState, ...structuredClone(normalized), selections: {}, activePage: 'project' };
  const serialized = JSON.stringify(next);
  const restored = JSON.parse(serialized);

  const app = buildAppMarkdown(restored);
  const design = buildDesignMarkdown(restored);
  const topo = buildTopoPrompt(restored);
  const ip = buildIpMarkdown(restored);

  if (!app || !design || !topo || !ip) throw new Error(`${key} output empty`);
  if (!restored.projectRecords?.[0]?.name) throw new Error(`${key} project name missing`);
  if (!serialized.includes(restored.projectRecords[0].name)) throw new Error(`${key} persistence missing name`);
  console.log(`${key} persistence-output OK`);
}

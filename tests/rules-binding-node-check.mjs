import { getGapSummaryHtml, getOutputTraceMap } from '../src/app/bindings/rulesBinding.js';
import { createInitialDomainState } from '../src/store/domainModels.js';

const initial = createInitialDomainState();
const html1 = getGapSummaryHtml(initial);
if (!html1.includes('客户名称')) throw new Error('gap summary missing default gaps');

const full = {
  ...initial,
  projectRecords: [{ name: '审计项目', customer: '客户A' }],
  overviewRecords: [{ name: '范围A' }],
  sceneRecords: [{ name: '场景A' }],
  assetRecords: [{ name: '对象A' }],
  secScenarioRecords: [{ name: '安全场景A' }],
  envRecords: [{ topic: '环境A' }],
  constraintRecords: [{ name: '约束A' }],
  principleRecords: [{ main: '原则A' }],
  zoneRecords: [{ name: '区域A' }],
  conduitRecords: [{ source: '区域A', target: '区域B' }],
  layerRecords: [{ structure: '三层' }],
  segRecords: [{ id: 'VLAN100' }],
  accessRecords: [{ object: '对象A' }],
  selectionRecords: [{ object: '对象A' }],
  deploymentRecords: [{ object: '对象A' }],
  topologyRecords: [{ object: '拓扑A' }],
  techSelectionRecords: [{ technology: 'NTP' }],
  linkRecords: [{ source: '对象A', target: '对象B' }],
};
const html2 = getGapSummaryHtml(full);
if (!html2.includes('当前关键字段已满足')) throw new Error('gap summary did not close');
const traces = getOutputTraceMap(full);
if (!traces['output-app-trace'].join('；').includes('审计项目')) throw new Error('app trace missing');
if (!traces['output-design-trace'].join('；').includes('NTP')) throw new Error('design trace missing');
if (!traces['output-topo-trace'].join('；').includes('拓扑A')) throw new Error('topo trace missing');
if (!traces['output-ip-trace'].join('；').includes('VLAN100')) throw new Error('ip trace missing');
console.log('rules binding OK');

import { buildDesignMarkdown, buildIpMarkdown } from '../src/output/outputBuilders.js';

const state = {
  projectRecords: [{ owner: '业主经理', confirmStatus: '业主已确认' }],
  secConsequenceRecords: [{ name: 'PLC-01', impact: '停线', severity: '高' }],
  secBaselineRecords: [{ object: '控制区', gap: '缺少白名单' }],
  secKeyRecords: [{ name: '工程师站', focus: '审计与授权' }],
  performanceRecords: [{ object: '主干链路', service: '生产数据', delay: '毫秒级', bandwidth: '千兆', risk: '中' }],
  stabilityRecords: [{ object: '控制区', risk: '中', control: '白名单', maintain: '集中维护' }],
  redundancyRecords: [{ object: '核心交换机', type: '链路冗余', structure: '双上联', required: '是', switch: '自动切换' }],
  segRecords: [{ zone: '控制区', id: 'VLAN100', usage: '控制通信', gateway: '192.168.1.1', range: '192.168.1.0/24', reserve: '20%' }],
  zoneRecords: [{ name: '控制区' }],
  accessRecords: [{ object: 'PLC-01', type: '有线' }],
  deploymentRecords: [{ object: 'PLC-01', location: '控制柜' }],
  constraintRecords: [{ name: '停机窗口', scope: '夜班' }],
  conduitRecords: [{ source: '控制区', target: '监控区', control: '受控开放' }],
  techSelectionRecords: [{ technology: 'NAT', scopeTarget: '接口区→控制区', goal: '重复地址转换', constraint: '登记映射表' }],
  topologyRecords: [], layerRecords: [],
};

const app = (await import('../src/output/outputBuilders.js')).buildAppMarkdown(state);
const design = buildDesignMarkdown(state);
const ip = buildIpMarkdown(state);
if (!app.includes('业主确认人：业主经理')) throw new Error('project owner not rendered');
if (!app.includes('业务后果与影响')) throw new Error('consequence section not rendered');
if (!app.includes('安全基线与缺口')) throw new Error('baseline section not rendered');
if (!app.includes('关键保护对象')) throw new Error('key asset section not rendered');
if (!design.includes('业务:生产数据')) throw new Error('legacy performance service not rendered');
if (!design.includes('控制:白名单')) throw new Error('legacy stability control not rendered');
if (!design.includes('必要性:是')) throw new Error('legacy redundancy required not rendered');
if (!design.includes('VLAN100')) throw new Error('legacy seg id not rendered');
if (!ip.includes('重复地址转换')) throw new Error('nat relation not rendered');
if (!ip.includes('20%')) throw new Error('reserve not rendered');
console.log('output legacy field compat OK');

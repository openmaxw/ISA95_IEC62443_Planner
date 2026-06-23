function validValue(value) {
  return typeof value === 'string' ? value.trim() !== '' : value !== undefined && value !== null && value !== '';
}

function firstValidText(records, key) {
  return (records ?? []).map((record) => record?.[key]).find(validValue) || '';
}

function joinValid(records, formatter) {
  return (records ?? []).map(formatter).filter(validValue).join('；');
}

export function getGapChecks(state) {
  const {
    projectRecords = [],
    overviewRecords = [],
    sceneRecords = [],
    assetRecords = [],
    secScenarioRecords = [],
    envRecords = [],
    constraintRecords = [],
    principleRecords = [],
    zoneRecords = [],
    conduitRecords = [],
    layerRecords = [],
    segRecords = [],
    accessRecords = [],
    selectionRecords = [],
    deploymentRecords = [],
  } = state;

  return [
    { label: '项目名称', outputs: ['应用概要', '设计概要', '网络拓扑', 'IP规划'], page: '1. 项目目标', ok: validValue(firstValidText(projectRecords, 'name')), note: '项目级输出标题与背景依赖该字段。' },
    { label: '客户名称', outputs: ['应用概要', '设计概要'], page: '1. 项目目标', ok: validValue(firstValidText(projectRecords, 'customer')), note: '客户信息影响项目背景与交付表达。' },
    { label: '范围界定', outputs: ['应用概要', '网络拓扑', 'IP规划'], page: '2. 范围界定', ok: validValue(firstValidText(overviewRecords, 'name')), note: '用于描述建设范围和拓扑覆盖边界。' },
    { label: '业务场景', outputs: ['应用概要', '设计概要', '网络拓扑'], page: '3. 业务流程', ok: validValue(firstValidText(sceneRecords, 'name')), note: '业务场景是设计推导的核心输入。' },
    { label: '关键对象', outputs: ['应用概要', '设计概要', '网络拓扑', 'IP规划'], page: '4. 设备归属', ok: validValue(firstValidText(assetRecords, 'name')), note: '对象池缺失会导致设计和输出都变空。' },
    { label: '安全场景', outputs: ['应用概要', '设计概要'], page: '05. 安全需求', ok: validValue(firstValidText(secScenarioRecords, 'name')), note: '安全背景和设计依据会明显不完整。' },
    { label: '环境条件', outputs: ['应用概要', '设计概要'], page: '6. 环境条件', ok: validValue(firstValidText(envRecords, 'topic')), note: '环境条件影响设计合理性说明。' },
    { label: '实施约束', outputs: ['应用概要', '设计概要', 'IP规划'], page: '7. 实施约束', ok: validValue(firstValidText(constraintRecords, 'name')), note: '实施与地址规划通常需要引用约束条件。' },
    { label: '设计原则', outputs: ['设计概要', 'IP规划', '网络拓扑'], page: '8. 设计原则', ok: validValue(firstValidText(principleRecords, 'main')), note: '没有设计原则会削弱设计结论的解释性。' },
    { label: '区域划分结果', outputs: ['设计概要', '网络拓扑', 'IP规划'], page: '09.1 区域划分', ok: validValue(firstValidText(zoneRecords, 'name')), note: 'Zone 是架构划分与地址规划的基础。' },
    { label: '通道划分结果', outputs: ['设计概要', '网络拓扑', 'IP规划'], page: '9.2 通道划分', ok: validValue(firstValidText(conduitRecords, 'source')), note: 'Conduit 用于描述互联与访问控制。' },
    { label: '网络分层结构', outputs: ['设计概要', '网络拓扑', 'IP规划'], page: '10.1 网络分层', ok: validValue(firstValidText(layerRecords, 'structure')), note: '分层结构决定拓扑与地址规划的表达。' },
    { label: '地址分段结果', outputs: ['设计概要', 'IP规划'], page: '10.5 地址分段', ok: validValue(firstValidText(segRecords, 'id')), note: 'IP 规划依赖 VLAN / 子网 / 网关信息。' },
    { label: '接入方式结果', outputs: ['设计概要', '网络拓扑'], page: '12.1 接入方式', ok: validValue(firstValidText(accessRecords, 'object')), note: '工程设计与拓扑工程化表达依赖接入结果。' },
    { label: '设备选型结果', outputs: ['设计概要', '网络拓扑'], page: '12.2 设备选型', ok: validValue(firstValidText(selectionRecords, 'object')), note: '关键设备的图示与说明依赖选型结果。' },
    { label: '部署设计结果', outputs: ['设计概要', '网络拓扑'], page: '11.3 部署设计', ok: validValue(firstValidText(deploymentRecords, 'object')), note: '部署要求影响工程交付与拓扑表达。' },
  ];
}

export function getGapSummaryHtml(state) {
  const gaps = getGapChecks(state).filter((item) => !item.ok);
  if (!gaps.length) {
    return '<tr><td colspan="4">当前关键字段已满足四类成果输出的最小闭环要求。</td></tr>';
  }
  return gaps.map((item) => `<tr><td>${item.label}</td><td>${item.outputs.join(' / ')}</td><td>${item.page}</td><td>${item.note}</td></tr>`).join('');
}

function renderGapSummary(state) {
  const target = document.getElementById('gap-summary-body');
  if (!target) return;
  target.innerHTML = getGapSummaryHtml(state);
}

export function getOutputTraceMap(state) {
  return {
    'output-app-trace': [
      `项目：${firstValidText(state.projectRecords, 'name') || '未填写'}`,
      `范围：${joinValid(state.overviewRecords, (r) => r?.name || '') || '未填写'}`,
      `业务：${joinValid(state.sceneRecords, (r) => r?.name || '') || '未填写'}`,
      `对象：${joinValid(state.assetRecords, (r) => r?.name || '') || '未填写'}`,
    ],
    'output-design-trace': [
      `原则：${joinValid(state.principleRecords, (r) => r?.main || r?.category || '') || '未填写'}`,
      `区域：${joinValid(state.zoneRecords, (r) => r?.name || '') || '未填写'}`,
      `通道：${joinValid(state.conduitRecords, (r) => (r?.source || r?.target) ? `${r.source || ''}→${r.target || ''}` : '') || '未填写'}`,
      `技术：${joinValid(state.techSelectionRecords, (r) => r?.technology || r?.name || '') || '未填写'}`,
    ],
    'output-topo-trace': [
      `拓扑：${joinValid(state.topologyRecords, (r) => r?.object || '') || '未填写'}`,
      `分层：${joinValid(state.layerRecords, (r) => r?.structure || r?.object || '') || '未填写'}`,
      `连接：${joinValid(state.linkRecords, (r) => (r?.source || r?.target) ? `${r.source || ''}→${r.target || ''}` : '') || '未填写'}`,
    ],
    'output-ip-trace': [
      `分段：${joinValid(state.segRecords, (r) => r?.id || '') || '未填写'}`,
      `区域：${joinValid(state.zoneRecords, (r) => r?.name || '') || '未填写'}`,
      `约束：${joinValid(state.constraintRecords, (r) => r?.name || '') || '未填写'}`,
    ],
  };
}

function renderOutputTrace(state) {
  const traces = getOutputTraceMap(state);

  Object.entries(traces).forEach(([id, lines]) => {
    const node = document.getElementById(id);
    if (node) node.textContent = lines.join('；');
  });
}

export function bindRules(store) {
  const refresh = () => {
    const state = store.getState();
    renderGapSummary(state);
    renderOutputTrace(state);
  };

  refresh();
  store.subscribe(refresh);
}

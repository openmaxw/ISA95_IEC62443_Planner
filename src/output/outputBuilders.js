function validValue(value) {
  return typeof value === 'string' ? value.trim() !== '' : value !== undefined && value !== null && value !== '';
}

function joinValid(records, formatter, separator = '；') {
  return (records ?? []).map(formatter).filter(validValue).join(separator);
}

function formalValue(value, fallback = '待补充') {
  return validValue(value) ? value : fallback;
}

function formalJoined(records, formatter, fallback = '待补充', separator = '；') {
  const text = joinValid(records, formatter, separator);
  return text || fallback;
}

function formatFormalList(items) {
  return items.map((item) => `- ${item}`).join('\n');
}

function cleanJoinText(value) {
  return validValue(value) ? value : '待补充';
}

function firstOf(record, keys, fallback = '') {
  for (const key of keys) {
    const value = record?.[key];
    if (validValue(value)) return value;
  }
  return fallback;
}

function safeLabel(value, fallback = '待确认') {
  return validValue(value) ? value : fallback;
}

function buildCommonOutputContext(state) {
  const {
    projectRecords = [], overviewRecords = [], sceneRecords = [], assetRecords = [],
    secScenarioRecords = [], secConsequenceRecords = [], secExposureRecords = [], secBaselineRecords = [], secKeyRecords = [], envRecords = [], constraintRecords = [],
    zoneRecords = [],
  } = state;
  return {
    project: projectRecords[0] || {},
    overviewText: joinValid(overviewRecords, (r) => validValue(r.name) || validValue(r.space) ? `${r.name || ''}${r.space ? '，' + r.space : ''}` : ''),
    deploymentText: joinValid(overviewRecords, (r) => validValue(r.distribution) || validValue(r.cross) ? `${r.distribution || ''}${r.cross ? ' / ' + r.cross : ''}` : ''),
    scaleText: joinValid(overviewRecords, (r) => validValue(r.scale) ? r.scale : ''),
    sceneText: joinValid(sceneRecords, (r) => validValue(r.name) ? `${r.name}${r.note ? '：' + r.note : ''}` : ''),
    relationText: joinValid(sceneRecords, (r) => validValue(r.source) || validValue(r.target) ? `${r.source || ''} → ${r.target || ''}${r.purpose ? '（' + r.purpose + '）' : ''}` : ''),
    objectText: joinValid(assetRecords, (r) => validValue(r.name) ? `${r.name}（${r.type || ''}${r.system ? ' / ' + r.system : ''}）` : ''),
    levelText: joinValid(assetRecords, (r) => validValue(r.name) ? `${r.name} -> ${r.level || ''}` : ''),
    securitySummary: joinValid(secScenarioRecords, (r) => validValue(r.name) ? `${r.name}${r.type ? ' / 类型:' + r.type : ''}${r.scope ? ' / 范围:' + r.scope : ''}${r.remote ? ' / 远程:' + r.remote : ''}${r.external ? ' / 外联:' + r.external : ''}${r.note ? ' / ' + r.note : ''}` : ''),
    consequenceSummary: joinValid(secConsequenceRecords, (r) => validValue(r.name) ? `${r.name}${r.type ? ' / 后果类型:' + r.type : ''}${r.impact ? ' / 影响:' + r.impact : ''}${r.severity ? ' / 严重度:' + r.severity : ''}${r.recovery ? ' / 恢复:' + r.recovery : ''}` : ''),
    exposureSummary: joinValid(secExposureRecords, (r) => validValue(r.name) ? `${r.name}${r.type ? ' / 暴露类型:' + r.type : ''}${r.source ? ' / 来源:' + r.source : ''}${r.control ? ' / 现控:' + r.control : ''}${r.risk ? ' / 风险:' + r.risk : ''}${r.note ? ' / ' + r.note : ''}` : ''),
    baselineSummary: joinValid(secBaselineRecords, (r) => validValue(r.object) || validValue(r.type) ? `${r.object || ''}${r.type ? ' / 基线:' + r.type : ''}${r.status ? ' / 状态:' + r.status : ''}${r.gap ? ' / 缺口:' + r.gap : ''}` : ''),
    keyAssetSummary: joinValid(secKeyRecords, (r) => validValue(r.name) ? `${r.name}${r.type ? ' / 类型:' + r.type : ''}${r.priority ? ' / 优先级:' + r.priority : ''}${r.focus ? ' / 关注:' + r.focus : ''}` : ''),
    envSummary: joinValid(envRecords, (r) => validValue(r.topic) ? `${r.topic}${r.interference ? ' / 干扰:' + r.interference : ''}${r.install ? ' / 安装:' + r.install : ''}${r.distance ? ' / 距离:' + r.distance : ''}${r.medium ? ' / 介质:' + r.medium : ''}${r.power ? ' / 供电:' + r.power : ''}${r.wireless ? ' / 无线:' + r.wireless : ''}${r.note ? ' / ' + r.note : ''}` : ''),
    constraintSummary: joinValid(constraintRecords, (r) => validValue(r.name) ? `${r.name}${r.type ? ' / 类型:' + r.type : ''}${r.required ? ' / 必须:' + r.required : ''}${r.scope ? ' / 范围:' + r.scope : ''}${r.existing ? ' / 继承:' + r.existing : ''}${r.ops ? ' / 运维:' + r.ops : ''}${r.acceptance ? ' / 验收:' + r.acceptance : ''}${r.outage ? ' / 窗口:' + r.outage : ''}${r.owner ? ' / 责任方:' + r.owner : ''}${r.note ? ' / 说明:' + r.note : ''}` : ''),
    summaryText: joinValid(projectRecords, (r) => validValue(r.goal) || validValue(r.scope) ? `${r.goal || ''} / ${r.scope || ''}${r.owner ? ' / 业主确认人:' + r.owner : ''}${r.confirmStatus ? ' / 状态:' + r.confirmStatus : ''}` : ''),
    focusText: joinValid(zoneRecords, (r) => validValue(r.name) ? `${r.name}${r.main ? ' / 依据:' + r.main : ''}${r.support ? ' / 支撑:' + r.support : ''}${r.legacy ? ' / 现网处理:' + r.legacy : ''}` : ''),
    systemSummary: joinValid(assetRecords, (r) => validValue(firstOf(r, ['system'])) ? `${firstOf(r, ['system'])}${r.name ? ' / 关键对象:' + r.name : ''}${firstOf(r, ['count']) ? ' / 当前数量:' + firstOf(r, ['count']) : ''}${firstOf(r, ['planCount']) ? ' / 规划数量:' + firstOf(r, ['planCount']) : ''}` : ''),
    keyConstraintList: joinValid(constraintRecords, (r) => validValue(r.name) ? `- ${r.name}${r.scope ? '：' + r.scope : ''}${r.existing ? ' / 继承:' + r.existing : ''}${r.ops ? ' / 运维:' + r.ops : ''}${r.acceptance ? ' / 验收:' + r.acceptance : ''}` : '', '\n'),
  };
}

function buildAppSectionBackground(ctx) {
  return `## 1. 项目背景与建设目标
项目名称：${formalValue(ctx.project.name)}
客户名称：${formalValue(ctx.project.customer)}
所属行业：${formalValue(ctx.project.industry)}
建设范围：${formalValue(ctx.project.scope)}
建设目标：${formalValue(ctx.project.goal)}
期望交付：${formalValue(ctx.project.delivery)}
业主确认人：${formalValue(ctx.project.owner)}
项目确认状态：${formalValue(ctx.project.confirmStatus)}

本项目面向 ${formalValue(ctx.project.customer)} 的 ${formalValue(ctx.project.industry)} 场景，建设重点为 ${cleanJoinText([ctx.overviewText, ctx.sceneText].filter(Boolean).join('；'))}。项目目标不是单纯形成网络连接关系，而是在既有业务边界、对象规模、安全要求与实施约束条件下，形成可实施、可扩展、可运维的工业网络规划与设计成果。`;
}

function buildAppSectionOverview(ctx) {
  return `## 2. 建设范围与业务概况
范围界定：${formalValue(ctx.overviewText)}
部署特征：${formalValue(ctx.deploymentText)}
规模特征：${formalValue(ctx.scaleText)}
业务场景：${formalValue(ctx.sceneText)}
系统关联：${formalValue(ctx.relationText)}

从项目边界看，本项目覆盖对象包括 ${formalValue(ctx.objectText)}，涉及 ${formalValue(ctx.levelText)}。整体业务具有 ${cleanJoinText([ctx.sceneText, ctx.relationText].filter(Boolean).join('；'))} 等特征，后续设计应围绕这些业务路径和对象关系形成一致的结构方案。`;
}

function buildAppSectionAssets(ctx) {
  return `## 3. 关键对象与系统构成
关键对象：${formalValue(ctx.objectText)}
层级分布：${formalValue(ctx.levelText)}
系统构成：${formalValue(ctx.systemSummary)}

从当前调研结果看，项目的关键对象已经覆盖业务系统、监控系统、控制系统、工程维护终端及相关网络对象。后续设计需要围绕这些对象建立清晰的区域归属、连接关系、地址规划和实施边界，避免出现对象接入方式不清、层级归属不明或边界控制缺失的情况。`;
}

function buildAppSectionSecurity(ctx) {
  return `## 4. 安全与实施约束
安全需求：${formalValue(ctx.securitySummary)}
业务后果与影响：${formalValue(ctx.consequenceSummary)}
暴露面与访问控制：${formalValue(ctx.exposureSummary)}
安全基线与缺口：${formalValue(ctx.baselineSummary)}
关键保护对象：${formalValue(ctx.keyAssetSummary)}
环境条件：${formalValue(ctx.envSummary)}
实施约束：${formalValue(ctx.constraintSummary)}

本项目的设计边界不仅来自业务需求，也来自安全与实施条件约束。后续设计需确保跨区访问受控、关键对象可审计、环境条件可满足、现网继承关系清晰，同时在停机窗口、第三方协同、扩容预留和维护组织方式上具备可执行性。`;
}

function buildAppSectionSummary(ctx) {
  return `## 5. 项目判断与设计关注重点
项目总体判断：${formalValue(ctx.summaryText)}
重点关注事项：${formalValue(ctx.focusText)}
关键约束清单：${formalValue(ctx.keyConstraintList)}

综合当前信息，本项目的设计重点不在单一设备选型，而在于把业务协同关系、区域边界、对象接入、总体网络结构、实施约束和后续扩展要求统一收敛到一套完整方案中，为后续设计概要、网络拓扑和 IP 规划提供一致输入。`;
}

function buildAppSectionActions() {
  const directRequirements = formatFormalList([
    '明确网络总体拓扑、分层关系与区域边界，避免业务路径和结构路径脱节',
    '明确关键对象的接入方式、部署位置、边界控制与维护路径',
    '明确地址分段原则、容量依据、网关位置及扩容预留策略',
    '明确现网继承、实施窗口、第三方协同和上线切换要求',
  ]);
  const nextActions = formatFormalList([
    '完成技术选择与网络设计收敛，形成结构性方案结论',
    '完成工程设计落实，形成对象级接入、选型、部署和连接关系说明',
    '输出设计概要、网络拓扑和 IP 规划成果，并进行一致性校核',
  ]);
  return `## 6. 后续设计要求
后续设计要求：
${directRequirements}

## 7. 建议的下一步工作
建议工作项：
${nextActions}`;
}

export function buildAppMarkdown(state) {
  const ctx = buildCommonOutputContext(state);
  return [
    '# 客户应用概要',
    buildAppSectionBackground(ctx),
    buildAppSectionOverview(ctx),
    buildAppSectionAssets(ctx),
    buildAppSectionSecurity(ctx),
    buildAppSectionSummary(ctx),
    buildAppSectionActions(),
  ].join('\n\n');
}

function buildDesignSectionInput(state) {
  const { projectRecords = [], overviewRecords = [], sceneRecords = [], assetRecords = [], secScenarioRecords = [], secConsequenceRecords = [], secBaselineRecords = [], secKeyRecords = [], envRecords = [], constraintRecords = [], principleRecords = [] } = state;
  const project = projectRecords[0] || {};
  return `## 1. 设计输入与设计目标
设计对象：${formalValue(project.customer)} / ${formalValue(project.industry)}
设计范围：${formalValue(project.scope)}
建设目标：${formalValue(project.goal)}
范围界定：${formalJoined(overviewRecords, (r) => validValue(r.name) ? `${r.name}${r.space ? ' / ' + r.space : ''}` : '')}
业务场景：${formalJoined(sceneRecords, (r) => validValue(r.name) ? `${r.name}：${r.source || ''}→${r.target || ''}${r.priority ? ' / 优先级:' + r.priority : ''}` : '')}
关键对象：${formalJoined(assetRecords, (r) => validValue(r.name) ? `${r.name}（${r.type || ''}）` : '')}
安全与实施约束：${cleanJoinText([
  joinValid(secScenarioRecords, (r) => validValue(r.name) ? `${r.name}${r.type ? ' / ' + r.type : ''}${r.scope ? ' / ' + r.scope : ''}` : ''),
  joinValid(secConsequenceRecords, (r) => validValue(r.name) ? `${r.name}${r.impact ? ' / ' + r.impact : ''}${r.severity ? ' / 严重度:' + r.severity : ''}` : ''),
  joinValid(secBaselineRecords, (r) => validValue(r.object) ? `${r.object}${r.gap ? ' / 缺口:' + r.gap : ''}` : ''),
  joinValid(secKeyRecords, (r) => validValue(r.name) ? `${r.name}${r.focus ? ' / 关注:' + r.focus : ''}` : ''),
  joinValid(envRecords, (r) => validValue(r.topic) ? `${r.topic}${r.interference ? ' / ' + r.interference : ''}${r.install ? ' / ' + r.install : ''}` : ''),
  joinValid(constraintRecords, (r) => validValue(r.name) ? `${r.name}${r.scope ? ' / ' + r.scope : ''}${r.existing ? ' / 继承 ' + r.existing : ''}` : ''),
].filter(Boolean).join('；'))}
设计原则：${formalJoined(principleRecords, (r) => validValue(r.category) || validValue(r.main) ? `${r.category || ''} / ${r.main || ''}${r.desc ? ' / ' + r.desc : ''}` : '')}

设计目标是在既有业务关系、安全边界、对象规模和实施约束基础上，形成结构清晰、边界明确、可工程落地、可持续扩展的工业网络方案，并为后续网络拓扑和 IP 规划提供一致输入。`;
}

function buildDesignSectionArchitecture(state) {
  const { zoneRecords = [], conduitRecords = [], interconnectRecords = [] } = state;
  return `## 2. 架构划分结果
区域划分结果：${formalJoined(zoneRecords, (r) => validValue(r.name) ? `${r.name}（${r.type || ''}）` : '')}
区域划分依据：${formalJoined(zoneRecords, (r) => validValue(r.name) ? `${r.name} / 主依据:${r.main || ''}${r.support ? ' / 支撑因素:' + r.support : ''}${r.boundaryRole ? ' / 边界角色:' + r.boundaryRole : ''}` : '')}
关键通道定义：${formalJoined(conduitRecords, (r) => validValue(r.source) || validValue(r.target) ? `${r.source || ''} → ${r.target || ''}${r.purpose ? ' / 用途:' + r.purpose : ''}${r.control ? ' / 控制:' + r.control : ''}${r.delay ? ' / 时延:' + r.delay : ''}` : '')}
区域互联方式：${formalJoined(interconnectRecords, (r) => validValue(r.structure) || validValue(r.boundary) ? `${r.source || ''}→${r.target || ''} / ${r.structure || ''}${r.boundary ? ' / ' + r.boundary : ''}${r.control ? ' / ' + r.control : ''}` : '', '待补充')}

本阶段的设计目的是先把业务对象、访问方向和边界责任收敛到清晰的区域与通道结构中，使后续网络设计与工程设计建立在明确、可审计、可持续扩展的结构基础上。

架构划分结论：跨区访问应统一收敛到明确边界，关键业务通过受控通道实现互联，边界设备与控制措施应在后续拓扑和工程设计中得到明确体现。`;
}

function buildDesignSectionNetwork(state) {
  const { techSelectionRecords = [], topologyRecords = [], layerRecords = [], performanceRecords = [], stabilityRecords = [], redundancyRecords = [], segRecords = [] } = state;
  return `## 3. 技术选择与网络设计结果
技术选择结果：${formalJoined(techSelectionRecords, (r) => validValue(r.technology) ? `${r.name || ''}${r.scopeTarget ? ' / 目标:' + r.scopeTarget : ''}${r.technology ? ' / 技术:' + r.technology : ''}${r.goal ? ' / 目标:' + r.goal : ''}${r.constraint ? ' / 约束:' + r.constraint : ''}` : '')}
网络总体拓扑：${formalJoined(topologyRecords, (r) => validValue(r.type) ? `${r.object || ''}${r.type ? ' / 拓扑:' + r.type : ''}${r.backbone ? ' / 骨干:' + r.backbone : ''}${r.access ? ' / 接入:' + r.access : ''}${r.tech ? ' / 技术约束:' + r.tech : ''}` : '')}
网络总体结构：${formalJoined(layerRecords, (r) => validValue(r.mode) ? r.mode : '')}
分层与结构结果：${formalJoined(layerRecords, (r) => validValue(r.structure) || validValue(r.scope) ? `${r.structure || ''}${r.scope ? ' / 覆盖:' + r.scope : ''}${r.policy ? ' / 策略:' + r.policy : ''}${r.note ? ' / 说明:' + r.note : ''}` : '')}
性能设计判断：${formalJoined(performanceRecords, (r) => validValue(r.object) ? `${r.object}${firstOf(r, ['service']) ? ' / 业务:' + firstOf(r, ['service']) : ''}${firstOf(r, ['latency', 'delay']) ? ' / 时延:' + firstOf(r, ['latency', 'delay']) : ''}${firstOf(r, ['bandwidth']) ? ' / 带宽:' + firstOf(r, ['bandwidth']) : ''}${firstOf(r, ['risk']) ? ' / 风险:' + firstOf(r, ['risk']) : ''}${firstOf(r, ['measure']) ? ' / 措施:' + firstOf(r, ['measure']) : ''}` : '')}
稳定性设计判断：${formalJoined(stabilityRecords, (r) => validValue(r.object) ? `${r.object}${firstOf(r, ['risk']) ? ' / 风险:' + firstOf(r, ['risk']) : ''}${firstOf(r, ['measure', 'control']) ? ' / 控制:' + firstOf(r, ['measure', 'control']) : ''}${firstOf(r, ['maintain']) ? ' / 维护:' + firstOf(r, ['maintain']) : ''}${firstOf(r, ['target']) ? ' / 目标:' + firstOf(r, ['target']) : ''}` : '')}
冗余设计建议：${formalJoined(redundancyRecords, (r) => validValue(r.object) ? `${r.object}${firstOf(r, ['type', 'mode']) ? ' / ' + firstOf(r, ['type', 'mode']) : ''}${firstOf(r, ['structure']) ? ' / ' + firstOf(r, ['structure']) : ''}${firstOf(r, ['required']) ? ' / 必要性:' + firstOf(r, ['required']) : ''}${firstOf(r, ['switch']) ? ' / 切换:' + firstOf(r, ['switch']) : ''}` : '')}
地址与分段策略：${formalJoined(segRecords, (r) => validValue(firstOf(r, ['zone', 'object'])) ? `${firstOf(r, ['zone', 'object'])}${firstOf(r, ['id']) ? ' / ' + firstOf(r, ['id']) : ''}${firstOf(r, ['usage', 'purpose']) ? ' / ' + firstOf(r, ['usage', 'purpose']) : ''}${firstOf(r, ['gateway']) ? ' / 网关:' + firstOf(r, ['gateway']) : ''}` : '')}

本阶段的设计重点，是把前序需求、安全边界与技术选择转化为网络结构层面的明确方案，包括总体拓扑、层级组织、性能目标、稳定性策略、冗余思路和地址分段原则。网络设计不直接回答具体设备如何安装，而是先回答网络应如何组织、边界应如何体现、扩展应如何预留。`;
}

function buildDesignSectionEngineering(state) {
  const { accessRecords = [], selectionRecords = [], deploymentRecords = [], linkRecords = [] } = state;
  return `## 4. 工程设计结果
对象接入实现：${formalJoined(accessRecords, (r) => validValue(r.object) ? `${r.object}${r.type ? ' / 接入:' + r.type : ''}${r.limit ? ' / 约束:' + r.limit : ''}${r.reason ? ' / 依据:' + r.reason : ''}` : '')}
关键设备落实：${formalJoined(selectionRecords, (r) => validValue(r.object) ? `${r.object}${r.result ? ' / 选型结果:' + r.result : ''}${r.capability ? ' / 关键能力:' + r.capability : ''}${r.reason ? ' / 依据:' + r.reason : ''}` : '')}
部署与施工要求：${formalJoined(deploymentRecords, (r) => validValue(r.object) ? `${r.object}${r.location ? ' @ ' + r.location : ''}${r.install ? ' / 安装:' + r.install : ''}${r.cabling ? ' / 布线:' + r.cabling : ''}${r.requirement ? ' / 要求:' + r.requirement : ''}` : '')}
对象级连接落实：${formalJoined(linkRecords, (r) => validValue(r.source) || validValue(r.target) ? `${r.source || ''}→${r.target || ''}${r.role ? ' / 角色:' + r.role : ''}${r.type ? ' / 类型:' + r.type : ''}${r.medium ? ' / 介质:' + r.medium : ''}${r.redundant ? ' / 冗余:' + r.redundant : ''}` : '')}
工程设计结论：本阶段不再定义网络总体拓扑和总体层级，而是把前序网络结构落到对象接入、设备选型、部署位置和对象级连接关系上，形成可施工、可交付、可运维的实施信息。`;
}

function buildDesignSectionConclusion(state) {
  const { principleRecords = [], interconnectRecords = [], constraintRecords = [], secLimitRecords = [] } = state;
  const pendingItems = formalJoined(constraintRecords, (r) => validValue(r.note) ? `${r.name || '约束项'} / ${r.note}` : '') !== '待补充'
    ? formalJoined(constraintRecords, (r) => validValue(r.note) ? `${r.name || '约束项'} / ${r.note}` : '')
    : formalJoined(secLimitRecords, (r) => validValue(r.name) ? `${r.name}${r.object ? ' / 对象:' + r.object : ''}${r.required ? ' / 必须:' + r.required : ''}${r.note ? ' / ' + r.note : ''}` : '');
  return `## 5. 设计结论与待确认事项
设计结论：${formalValue([formalJoined(principleRecords, (r) => validValue(r.category) || validValue(r.main) ? `${r.category || ''} / ${r.main || ''}${r.desc ? ' / ' + r.desc : ''}` : ''), formalJoined(interconnectRecords, (r) => validValue(r.structure) ? `${r.source || ''}→${r.target || ''} / ${r.structure}` : '')].filter((item) => item && item !== '待补充').join('；'))}
待确认事项：${formalValue(pendingItems, '当前未识别需额外确认的关键约束项。')}`;
}

function buildDesignSectionDelivery() {
  const deliveryAdvice = formatFormalList([
    '网络拓扑：体现区域边界、关键互联、冗余链路、维护入口和主要部署位置',
    'IP 规划：体现 VLAN / 子网、网关、用途、容量、预留和扩展依据',
    '风险说明：若存在现网继承、停机窗口或第三方接口限制，应单列“实施前提与风险说明”章节',
  ]);
  return `## 6. 交付建议
${deliveryAdvice}`;
}

export function buildDesignMarkdown(state) {
  return [
    '# 设计概要',
    buildDesignSectionInput(state),
    buildDesignSectionArchitecture(state),
    buildDesignSectionNetwork(state),
    buildDesignSectionEngineering(state),
    buildDesignSectionConclusion(state),
    buildDesignSectionDelivery(),
  ].join('\n\n');
}

export function buildTopoPrompt(state) {
  const { projectRecords = [], topologyRecords = [], layerRecords = [], techSelectionRecords = [], zoneRecords = [], conduitRecords = [], interconnectRecords = [], assetRecords = [], selectionRecords = [], secKeyRecords = [], linkRecords = [], accessRecords = [], deploymentRecords = [] } = state;
  const project = projectRecords[0] || {};
  return `请基于本项目前序调研与设计结果，生成一张正式的工业网络拓扑说明图。输出目标是“可用于方案汇报与设计交底的拓扑图”，而不是说明文字。请严格按照以下要求绘制：

## 1. 绘图目标
- 项目名称：${project.name || ''}
- 建设范围：${project.scope || ''}
- 建设目标：${project.goal || ''}
- 绘图目的：体现本项目的区域边界、网络总体结构、关键对象、关键链路、边界设备、冗余关系、维护入口与对象部署关系。

## 2. 图中必须体现的总体结构
- 网络总体拓扑：${formalJoined(topologyRecords, (r) => validValue(r.type) ? `${r.object || ''}${r.type ? ' / ' + r.type : ''}${r.backbone ? ' / 骨干:' + r.backbone : ''}${r.access ? ' / 接入:' + r.access : ''}` : '')}
- 网络分层：${formalJoined(layerRecords, (r) => validValue(r.mode) ? r.mode : '')}
- 层级结构：${formalJoined(layerRecords, (r) => validValue(r.structure) ? r.structure : '')}
- 结构约束：${formalJoined(techSelectionRecords, (r) => validValue(r.technology) ? `${r.scopeTarget || ''}${r.technology ? ' / ' + r.technology : ''}${r.constraint ? ' / ' + r.constraint : ''}` : '')}

## 3. 图中必须明确绘出的边界与区域
- 区域划分：${formalJoined(zoneRecords, (r) => validValue(r.name) ? `${r.name}（${r.type || ''}）` : '')}
- 区域包含对象：${formalJoined(zoneRecords, (r) => validValue(r.name) || validValue(r.object) ? `${r.name || ''} -> ${r.object || ''}${r.support ? ' / 支撑:' + r.support : ''}` : '')}
- 通道定义：${formalJoined(conduitRecords, (r) => validValue(r.source) || validValue(r.target) ? `${r.source || ''} → ${r.target || ''}${r.purpose ? ' / ' + r.purpose : ''}${r.scene ? ' / 场景:' + r.scene : ''}` : '')}
- 边界设备与边界实现：${formalJoined(interconnectRecords, (r) => validValue(r.boundary) || validValue(r.structure) ? `${r.source || ''}→${r.target || ''}${r.boundary ? ' / 边界设备:' + r.boundary : ''}${r.structure ? ' / 互联:' + r.structure : ''}${r.control ? ' / 控制:' + r.control : ''}` : '')}

## 4. 图中必须明确绘出的关键对象
- 关键对象：${joinValid(assetRecords, (r) => validValue(r.name) ? `${r.name}（${r.type || ''} / ${r.level || ''} / ${r.location || ''}）` : '') || ''}
- 关键设备与选型结果：${joinValid(selectionRecords, (r) => validValue(r.object) ? `${r.object}${r.result ? ' / ' + r.result : ''}${r.capability ? ' / ' + r.capability : ''}` : '') || ''}
- 必须突出表现的安全关注点：${formalJoined(secKeyRecords, (r) => validValue(r.name) ? `${r.name}${r.focus ? ' / ' + r.focus : ''}${r.priority ? ' / 优先级:' + r.priority : ''}` : '')}

## 5. 图中必须明确绘出的关键链路与控制关系
- 对象级连接关系：${joinValid(linkRecords, (r) => validValue(r.source) || validValue(r.target) ? `${r.source || ''} → ${r.target || ''}${r.scene ? ' / ' + r.scene : ''}${r.type ? ' / 类型:' + r.type : ''}${r.role ? ' / 角色:' + r.role : ''}` : '') || ''}
- 冗余与关键控制路径：${joinValid(linkRecords, (r) => validValue(r.role) || validValue(r.redundant) ? `${r.source || ''} → ${r.target || ''}${r.role ? ' / ' + r.role : ''}${r.redundant ? ' / 冗余:' + r.redundant : ''}` : '') || ''}
- 接入方式：${joinValid(accessRecords, (r) => validValue(r.object) ? `${r.object}${r.type ? ' / 接入:' + r.type : ''}${r.limit ? ' / 约束:' + r.limit : ''}` : '') || ''}

## 6. 图中可按逻辑归组表示的内容
- 可归组对象：同一层级、同一区域、同一功能的一般终端或普通接入对象可按逻辑归组表示，但核心交换机、边界设备、服务器、控制器、工程维护终端和关键链路必须单独绘出。
- 部署与位置提示：${joinValid(deploymentRecords, (r) => validValue(r.object) ? `${r.object}${r.location ? ' @ ' + r.location : ''}${r.install ? ' / ' + r.install : ''}` : '') || ''}

## 7. 绘图要求
- 必须画出层级、区域、边界、关键对象、关键链路、边界设备、工业DMZ（如有）、访问方向、冗余关系。
- 必须区分主干、汇聚、接入、维护入口、关键服务器、控制器和边界控制对象。
- 图中所有标题、区域名称、设备名称、链路名称、图例、标注文字、说明文字必须全部使用中文，不得出现英文标签或中英混排标注；如对象原名为英文缩写，也应优先采用中文名称或“中文名称（英文缩写）”方式表达。
- 图中文字尽量简洁，名称统一。
- 不要输出解释性长文，不要输出 Markdown 说明，只输出拓扑图本身。`;
}

export function buildIpMarkdown(state) {
  const { projectRecords = [], overviewRecords = [], zoneRecords = [], assetRecords = [], accessRecords = [], sceneRecords = [], layerRecords = [], segRecords = [], principleRecords = [], constraintRecords = [], conduitRecords = [], techSelectionRecords = [] } = state;
  const project = projectRecords[0] || {};
  return `请基于本项目前序调研与设计结果，生成一份适合方案设计、实施配置和交付存档使用的 IP 地址规划表。请严格依据以下信息输出，并尽量以结构化表格形式呈现：

## 1. 项目背景
- 项目名称：${project.name || ''}
- 建设范围：${project.scope || ''}
- 建设目标：${project.goal || ''}
- 场景特点：${joinValid(overviewRecords, (r) => validValue(r.scale) || validValue(r.note) ? `${r.scale || ''}${r.note ? ' / ' + r.note : ''}` : '') || ''}

## 2. 地址规划范围
- 规划涉及范围：${formalJoined(overviewRecords, (r) => validValue(r.name) ? r.name : '')}；${formalJoined(zoneRecords, (r) => validValue(r.name) ? r.name : '')}；${formalJoined(assetRecords, (r) => validValue(r.name) ? r.name : '')}
- 固定地址对象：${formalJoined(segRecords, (r) => validValue(firstOf(r, ['fixed'])) ? `${firstOf(r, ['zone', 'object']) || ''}: ${firstOf(r, ['fixed'])}` : '')}
- 动态地址策略：${formalJoined(segRecords, (r) => validValue(firstOf(r, ['mode'])) ? `${firstOf(r, ['zone', 'object']) || ''}: ${firstOf(r, ['mode'])}` : '')}
- 维护与接口预留：${formalJoined(accessRecords, (r) => validValue(r.object) && validValue(r.limit) ? `${r.object} / ${r.limit}` : '')}
- 现网继承与接口边界：${formalJoined(overviewRecords, (r) => validValue(r.inheritance) ? `${r.name || ''} / ${r.inheritance}${r.phase ? ' / 阶段:' + r.phase : ''}` : '')}；${formalJoined(sceneRecords, (r) => validValue(r.interface) ? `${r.name || ''} / ${r.interface}${r.priority ? ' / 优先级:' + r.priority : ''}` : '')}

## 3. 地址与分段依据
- 分层结构：${formalJoined(layerRecords, (r) => validValue(r.structure) ? r.structure : '')}
- 区域划分结果：${formalJoined(zoneRecords, (r) => validValue(r.name) ? r.name : '')}
- VLAN / 子网对应关系：${formalJoined(segRecords, (r) => validValue(firstOf(r, ['zone', 'object'])) || validValue(firstOf(r, ['id'])) ? `${safeLabel(firstOf(r, ['zone', 'object']))} -> ${safeLabel(firstOf(r, ['id']))}` : '', '待确认')}
- 分段原则：${formalJoined(principleRecords, (r) => validValue(r.main) ? r.main : '')}
- 继承规则：${formalJoined(constraintRecords, (r) => validValue(r.existing) ? r.existing : '')}
- 地址用途：${formalJoined(segRecords, (r) => validValue(firstOf(r, ['usage', 'purpose'])) || validValue(firstOf(r, ['zone', 'object'])) ? `${safeLabel(firstOf(r, ['zone', 'object']))}: ${safeLabel(firstOf(r, ['usage', 'purpose']))}` : '', '待确认')}
- 承载数量：${formalJoined(segRecords, (r) => validValue(firstOf(r, ['count'])) ? `${firstOf(r, ['zone', 'object']) || ''}: ${firstOf(r, ['count'])}` : '')}
- 固定地址对象：${formalJoined(segRecords, (r) => validValue(firstOf(r, ['fixed'])) ? `${firstOf(r, ['zone', 'object']) || ''}: ${firstOf(r, ['fixed'])}` : '')}
- 网关规则：${formalJoined(segRecords, (r) => validValue(firstOf(r, ['gatewayNode'])) || validValue(firstOf(r, ['gateway'])) || validValue(firstOf(r, ['zone', 'object'])) ? `${safeLabel(firstOf(r, ['zone', 'object']))}: ${safeLabel(firstOf(r, ['gatewayNode']))} / ${safeLabel(firstOf(r, ['gateway']))}` : '', '待确认')}
- 预留与扩展依据：${formalJoined(segRecords, (r) => validValue(firstOf(r, ['reserve'])) || validValue(firstOf(r, ['expand', 'margin'])) || validValue(firstOf(r, ['zone', 'object'])) ? `${safeLabel(firstOf(r, ['zone', 'object']))}: ${safeLabel(firstOf(r, ['reserve']))} / ${safeLabel(firstOf(r, ['expand', 'margin']))}${r.note ? ' / ' + r.note : ''}` : '', '待确认')}
- 安全与运维约束：${formalJoined(conduitRecords, (r) => validValue(r.control) ? `${r.source || ''}→${r.target || ''}: ${r.control}` : '')}；${formalJoined(constraintRecords, (r) => validValue(r.name) ? `${r.name || ''}${r.scope ? ' / ' + r.scope : ''}${r.ops ? ' / 运维:' + r.ops : ''}${r.acceptance ? ' / 验收:' + r.acceptance : ''}` : '')}
- NAT / 地址转换关系：${formalJoined(techSelectionRecords, (r) => validValue(r.technology) && r.technology === 'NAT' ? `${r.scopeTarget || r.name || ''}${r.goal ? ' / 目标:' + r.goal : ''}${r.constraint ? ' / 约束:' + r.constraint : ''}` : '', '当前未定义 NAT 或地址转换关系')}

## 4. 输出格式要求
请优先输出结构化表格，并至少包含以下字段：
- 区域名称
- 网络层级
- VLAN ID
- 子网 / 掩码
- 网关地址
- 网关位置
- 地址范围
- 固定地址对象
- 动态地址范围 / DHCP 策略
- 地址用途
- 预计数量
- 预留说明
- 扩展依据
- 关联安全边界 / 访问控制要求
- NAT / 地址转换关系（如有）
- 备注

## 5. 规划原则
- 地址规划应体现区域隔离、网络层次和业务边界
- 固定地址对象应便于管理、维护和故障定位
- 关键控制对象、监控平台、维护终端、接口服务器应便于区分和审计
- 地址段需考虑后续扩展余量，并避免与既有地址规则冲突
- 若同一区域下还需要进一步拆分子系统或维护子网，应在表中额外列出子分段建议
- 输出结果要便于实施配置、交付归档和后续扩容；如果现有信息不足，请显式指出仍待确认的关键字段

## 6. 额外要求
- 如果某个区域尚未明确 VLAN / 子网 / 网关，请不要虚构，需标记为“待确认”
- 如果固定地址对象、动态地址策略或维护地址未完全明确，请分栏列出并说明依据
- 如果现网继承规则与推荐规划冲突，请显式列出“继承方案”和“推荐方案”两套表达
- 输出结果应优先保证实施可用、交付可读、扩容可追溯`;
}

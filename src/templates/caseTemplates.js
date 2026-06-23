export const caseTemplates = {
  "mes": {
    "projectRecords": [
      {
        "name": "白色家电制造执行集成改造项目",
        "customer": "某白色家电制造企业",
        "industry": "离散制造",
        "scope": "单厂区",
        "goal": "改造",
        "delivery": "应用概要 / 设计概要 / 网络拓扑 / IP 规划 / 设备部署说明 / 实施切换建议",
        "owner": "业主信息化经理",
        "confirmStatus": "业主已确认"
      }
    ],
    "overviewRecords": [
      {
        "name": "总装车间与信息中心",
        "space": "1 个厂区 / 2 个车间 / 1 个信息中心",
        "distribution": "跨楼栋",
        "cross": "跨车间",
        "scale": "中等规模（服务器 6 台、监控操作站 18 台、控制器 24 台）",
        "objectCount": "约 160 台生产、监控与网络对象",
        "keyCount": "PLC 24 / HMI 18 / 服务器 6 / 核心网络设备 12",
        "growth": "未来 3 年扩容约 30%",
        "source": "设备台账",
        "existingNetwork": "已有核心/汇聚/接入三层骨架网络",
        "inheritance": "保留现网主干与 10.10.x 地址规则",
        "type": "单厂区",
        "category": "跨楼栋",
        "phase": "分步实施",
        "note": "信息中心与总装车间之间已有单模光纤主干"
      }
    ],
    "sceneRecords": [
      {
        "name": "MES下发工单",
        "mode": "多区域协同",
        "source": "MES-01",
        "target": "SCADA-01",
        "purpose": "生产数据",
        "medium": "有线",
        "continuity": "中",
        "traffic": "工单、配方、条码绑定与计划状态下发",
        "interface": "MES接口服务",
        "protocol": "HTTPS / 数据库接口",
        "priority": "首期必须",
        "note": "生产工单、工艺参数、工位条码绑定信息与计划状态由 MES 下发至车间监控侧"
      },
      {
        "name": "SCADA采集PLC",
        "mode": "单线独立",
        "source": "SCADA-01",
        "target": "PLC-01",
        "purpose": "控制",
        "medium": "有线",
        "continuity": "高",
        "traffic": "状态采集与受限控制命令",
        "interface": "SCADA采控接口",
        "protocol": "OPC UA / 厂商驱动",
        "priority": "首期必须",
        "note": "SCADA 实时采集 PLC 状态并下发受限控制命令"
      },
      {
        "name": "历史库汇总",
        "mode": "多区域协同",
        "source": "SCADA-01",
        "target": "HIST-01",
        "purpose": "生产数据",
        "medium": "有线",
        "continuity": "中",
        "traffic": "趋势、告警、能耗与追溯数据入库",
        "interface": "历史库采集接口",
        "protocol": "SQL / OPC UA",
        "priority": "首期建议",
        "note": "关键生产、告警与质量追溯数据需集中入库并保留 12 个月"
      }
    ],
    "assetRecords": [
      {
        "name": "MES-01",
        "type": "MES",
        "system": "MES系统",
        "location": "总装车间与信息中心",
        "level": "Level 4",
        "status": "现有",
        "access": "有线",
        "criticality": "中",
        "count": "2",
        "planCount": "3",
        "addressing": "固定地址",
        "countSource": "设备台账",
        "protocol": "HTTPS / SQL",
        "traffic": "计划与工单交互",
        "note": "部署在信息中心虚拟化平台"
      },
      {
        "name": "SCADA-01",
        "type": "SCADA",
        "system": "监控系统",
        "location": "总装车间与信息中心",
        "level": "Level 3",
        "status": "现有",
        "access": "有线",
        "criticality": "高",
        "count": "2",
        "planCount": "3",
        "addressing": "固定地址",
        "countSource": "设备台账",
        "protocol": "OPC UA / 工业驱动",
        "traffic": "高频状态采集",
        "note": "双网卡接入监控操作区"
      },
      {
        "name": "HIST-01",
        "type": "历史数据库",
        "system": "历史库系统",
        "location": "总装车间与信息中心",
        "level": "Level 3",
        "status": "新建",
        "access": "有线",
        "criticality": "中",
        "count": "1",
        "planCount": "2",
        "addressing": "固定地址",
        "countSource": "设计图纸",
        "protocol": "SQL",
        "traffic": "趋势与告警数据存储",
        "note": "用于趋势、报表与追溯"
      },
      {
        "name": "ENG-01",
        "type": "工程师站",
        "system": "维护系统",
        "location": "总装车间与信息中心",
        "level": "Level 3",
        "status": "现有",
        "access": "有线",
        "criticality": "高",
        "count": "4",
        "planCount": "6",
        "addressing": "固定地址",
        "countSource": "设备台账",
        "protocol": "远程维护 / HTTPS",
        "traffic": "按需维护流量",
        "note": "第三方维护与调试使用"
      },
      {
        "name": "PLC-01",
        "type": "PLC",
        "system": "产线控制系统",
        "location": "总装车间与信息中心",
        "level": "Level 1",
        "status": "现有",
        "access": "有线",
        "criticality": "高",
        "count": "24",
        "planCount": "32",
        "addressing": "固定地址",
        "countSource": "设备台账",
        "protocol": "Profinet / Modbus TCP",
        "traffic": "实时控制报文",
        "note": "总装主线 PLC"
      },
      {
        "name": "HMI-01",
        "type": "HMI",
        "system": "产线控制系统",
        "location": "总装车间与信息中心",
        "level": "Level 1",
        "status": "现有",
        "access": "有线",
        "criticality": "中",
        "count": "18",
        "planCount": "24",
        "addressing": "固定地址",
        "countSource": "设备台账",
        "protocol": "Profinet / 工业以太网",
        "traffic": "人机交互与状态显示",
        "note": "线边操作终端"
      }
    ],
    "secScenarioRecords": [
      {
        "name": "IT/OT 跨网访问",
        "type": "跨区访问",
        "scope": "MES-01 / SCADA-01",
        "remote": "受控",
        "external": "无",
        "note": "MES 需访问生产状态，禁止直接下探到 PLC"
      },
      {
        "name": "第三方维护终端接入",
        "type": "远程维护",
        "scope": "ENG-01",
        "remote": "按需",
        "external": "第三方集成商",
        "note": "维护过程需审计并限时开放"
      }
    ],
    "secConsequenceRecords": [
      {
        "name": "PLC-01",
        "type": "停产",
        "impact": "产线停机",
        "severity": "高",
        "recovery": "需人工恢复与重启确认",
        "note": "控制链路中断会直接影响产能"
      }
    ],
    "secExposureRecords": [
      {
        "name": "ENG-01",
        "type": "远程访问",
        "source": "VPN远程维护 / MES 到 SCADA 跨区访问 / 第三方集成商维护 / 按需",
        "control": "堡垒机 + 白名单 + 审计",
        "risk": "高",
        "note": "需要堡垒机与白名单策略"
      }
    ],
    "secBaselineRecords": [
      {
        "type": "边界访问控制",
        "object": "MES-01",
        "status": "现网可互通",
        "evidence": "当前缺少边界设备审计记录",
        "gap": "缺少区域边界与访问白名单",
        "note": "需补齐审计与最小权限"
      }
    ],
    "topologyRecords": [
      {
        "object": "白色家电工厂主干网络",
        "type": "混合型",
        "backbone": "信息中心双核心汇聚到车间汇聚",
        "access": "车间交换机星型接入控制与监控对象",
        "scope": "信息中心至总装车间主干",
        "basis": "适配现网主干并兼顾改造连续性",
        "tech": "标准工业以太网主干 + 工业防火墙边界控制",
        "note": "主干保持集中汇聚，控制侧局部独立接入"
      },
      {
        "object": "监控操作区至基础控制区控制网络",
        "type": "星型",
        "backbone": "监控操作区汇聚交换机下联控制交换节点",
        "access": "PLC、HMI 和工程师站按控制单元星型接入",
        "scope": "总装车间控制域",
        "basis": "控制对象固定、维护路径需清晰、广播域需可控",
        "tech": "标准工业以太网控制接入 + 边界白名单",
        "note": "控制对象不采用环网扩散，优先保证排障与边界控制清晰"
      }
    ],
    "secLimitRecords": [
      {
        "name": "控制区访问限制",
        "type": "访问限制",
        "object": "PLC-01",
        "required": "是",
        "note": "不允许来自信息处理区的直达访问；仅允许监控操作区受控访问"
      }
    ],
    "secKeyRecords": [
      {
        "name": "SCADA-01",
        "type": "设备",
        "reason": "信息处理区 ↔ 监控操作区边界隔离",
        "focus": "白名单 / 日志审计 / 会话限制",
        "priority": "高",
        "note": "边界设备需双机部署"
      }
    ],
    "envRecords": [
      {
        "topic": "总装车间与信息中心",
        "interference": "无明显干扰",
        "install": "常规屏蔽布线",
        "distance": "主干走桥架",
        "medium": "铜缆 + 光纤",
        "power": "常规供电",
        "wireless": "不建议",
        "note": "普通工业现场"
      },
      {
        "topic": "总装车间与信息中心",
        "interference": "环境稳定",
        "install": "核心与安全设备集中上架",
        "distance": "信息中心机房内部",
        "medium": "机房内标准布线",
        "power": "UPS 供电",
        "wireless": "不涉及",
        "note": "信息中心恒温机房"
      },
      {
        "topic": "总装车间与信息中心",
        "interference": "维护终端存在第三方接入场景",
        "install": "维护口集中在监控操作区",
        "distance": "维护路径经边界设备转发",
        "medium": "有线为主",
        "power": "标准机柜供电",
        "wireless": "默认关闭",
        "note": "需满足审计与授权窗口要求"
      }
    ],
    "constraintRecords": [
      {
        "name": "现网改造窗口",
        "type": "停机窗口",
        "required": "是",
        "scope": "总装车间与信息中心",
        "existing": "现有 10.10.x 地址规则需继承",
        "ops": "按阶段切换",
        "acceptance": "切换记录与联调通过",
        "outage": "单次窗口 4 小时",
        "owner": "业主IT / 集成商",
        "note": "切换需分阶段实施"
      },
      {
        "name": "第三方系统",
        "type": "第三方接口",
        "required": "是",
        "scope": "总装车间与信息中心",
        "existing": "现有 SCADA 命名规则保留",
        "ops": "需第三方配合联调",
        "acceptance": "兼容现有上位系统配置",
        "outage": "接口切换需预约",
        "owner": "MES厂商 / 集成商",
        "note": "需兼容现有上位系统配置"
      },
      {
        "name": "运维协同边界",
        "type": "运维协同",
        "required": "是",
        "scope": "总装车间与信息中心",
        "existing": "维护台账与审批流程沿用现网制度",
        "ops": "维护前审批、维护后留痕",
        "acceptance": "审计记录、回退方案与变更单齐全",
        "outage": "维护原则上不影响生产主线连续运行",
        "owner": "业主IT / 自动化团队 / 第三方集成商",
        "note": "需明确谁提供点表、谁执行联调、谁确认投运"
      }
    ],
    "principleRecords": [
      {
        "category": "区域划分思路",
        "main": "优先按风险边界",
        "scope": "总装车间与信息中心",
        "basis": "MES 与控制侧分区",
        "desc": "信息系统、监控操作与控制层严格分区",
        "note": "先划清信息处理区、监控操作区与控制区"
      },
      {
        "category": "通道控制思路",
        "main": "优先按业务单元",
        "scope": "总装车间与信息中心",
        "basis": "仅开放 MES、SCADA 与历史库必要流量",
        "desc": "跨区访问全部通过工业防火墙白名单",
        "note": "所有放行流量需形成白名单"
      },
      {
        "category": "地址分段思路",
        "main": "优先按运维责任",
        "scope": "总装车间与信息中心",
        "basis": "信息区、监控区、控制区独立网段",
        "desc": "控制面保留更大扩容余量",
        "note": "地址分段需兼顾现网继承与三年扩容"
      }
    ],
    "zoneRecords": [
      {
        "name": "信息处理区",
        "type": "信息处理区",
        "object": "MES-01",
        "main": "业务单元",
        "support": "历史库与管理终端",
        "legacy": "尽量保留",
        "level": "中",
        "boundaryRole": "内部区域",
        "scope": "总装车间与信息中心",
        "note": "承载 MES、历史库与信息中心业务服务器"
      },
      {
        "name": "监控操作区",
        "type": "监控操作区",
        "object": "SCADA-01",
        "main": "业务单元",
        "support": "工程师站",
        "legacy": "尽量保留",
        "level": "高",
        "boundaryRole": "关键边界区域",
        "scope": "总装车间与信息中心",
        "note": "承载 SCADA 与运维终端"
      },
      {
        "name": "基础控制区",
        "type": "基础控制区",
        "object": "PLC-01",
        "main": "风险边界",
        "support": "远程 IO 与 HMI",
        "legacy": "尽量保留",
        "level": "高",
        "boundaryRole": "内部区域",
        "scope": "总装车间与信息中心",
        "note": "承载 PLC 与产线控制设备"
      }
    ],
    "conduitRecords": [
      {
        "source": "信息处理区",
        "target": "监控操作区",
        "scene": "MES下发工单",
        "purpose": "数据采集",
        "direction": "双向",
        "medium": "有线",
        "control": "经边界设备开放",
        "delay": "秒级",
        "criticality": "中",
        "note": "仅开放工单、报表与状态同步所需端口"
      },
      {
        "source": "监控操作区",
        "target": "基础控制区",
        "scene": "SCADA采集PLC",
        "purpose": "控制",
        "direction": "受限双向",
        "medium": "有线",
        "control": "受控开放",
        "delay": "毫秒级",
        "criticality": "高",
        "note": "控制与采集报文分级限流"
      },
      {
        "source": "监控操作区",
        "target": "信息处理区",
        "scene": "历史库汇总",
        "purpose": "数据采集",
        "direction": "单向",
        "medium": "有线",
        "control": "受控开放",
        "delay": "普通",
        "criticality": "中",
        "note": "趋势与报表数据单向上传历史库"
      }
    ],
    "interconnectRecords": [
      {
        "source": "信息处理区",
        "target": "监控操作区",
        "structure": "经工业防火墙互联",
        "boundary": "工业防火墙",
        "dmz": "否",
        "direct": "仅受控直连",
        "control": "白名单",
        "note": "建议双机热备"
      },
      {
        "source": "监控操作区",
        "target": "基础控制区",
        "structure": "经三层网关与 ACL 互联",
        "boundary": "汇聚三层交换机",
        "dmz": "否",
        "direct": "禁止其他区域直接互通",
        "control": "ACL + 工业协议端口控制",
        "note": "仅开放 SCADA 与工程维护所需端口"
      }
    ],
    "layerRecords": [
      {
        "object": "厂区主干网络",
        "mode": "二三层混合",
        "structure": "核心 / 汇聚 / 接入",
        "scope": "信息中心到车间",
        "policy": "跨层访问经网关控制",
        "note": "上层三层，控制侧二层"
      }
    ],
    "performanceRecords": [
      {
        "object": "SCADA-01",
        "service": "PLC 到 SCADA",
        "delay": "毫秒级",
        "bandwidth": "千兆",
        "risk": "中",
        "note": "控制报文优先级高于历史数据同步"
      },
      {
        "object": "MES-01",
        "service": "MES 到 SCADA",
        "delay": "秒级",
        "bandwidth": "千兆",
        "risk": "低",
        "note": "工单与报表业务可批量传输"
      }
    ],
    "stabilityRecords": [
      {
        "object": "监控操作区网络",
        "risk": "广播扩散",
        "impact": "单车间",
        "control": "划分广播域",
        "maintain": "变更窗口",
        "note": "监控终端单独 VLAN"
      },
      {
        "object": "基础控制区",
        "risk": "误接入造成扰动",
        "impact": "单产线",
        "control": "端口绑定与白名单",
        "maintain": "停线窗口",
        "note": "控制网口禁止办公终端接入"
      }
    ],
    "redundancyRecords": [
      {
        "object": "SCADA-01",
        "type": "双上联",
        "structure": "双上联到汇聚",
        "required": "是",
        "switch": "秒级恢复",
        "note": "关键监控站双链路冗余"
      },
      {
        "object": "SCADA-01",
        "type": "设备冗余",
        "structure": "双机热备",
        "required": "是",
        "switch": "秒级恢复",
        "note": "边界设备不能单点"
      }
    ],
    "segRecords": [
      {
        "zone": "信息处理区",
        "type": "管理网段",
        "id": "VLAN 110 / 10.10.110.0/24",
        "mode": "固定+动态",
        "usage": "MES、历史库与管理终端",
        "count": "40",
        "objectType": "服务器、终端",
        "capacityBasis": "按服务器与管理终端统计",
        "fixed": "MES-01 / HIST-01",
        "gateway": "10.10.110.1",
        "gatewayNode": "核心三层交换机",
        "reserve": "20%",
        "expand": "按 3 年扩容",
        "note": "保留对 ERP / AD 扩展地址"
      },
      {
        "zone": "监控操作区",
        "type": "监控网段",
        "id": "VLAN 120 / 10.10.120.0/24",
        "mode": "固定地址",
        "usage": "SCADA监控与工程维护",
        "count": "30",
        "objectType": "SCADA、工程师站",
        "capacityBasis": "按监控站点和维护终端统计",
        "fixed": "SCADA-01 / ENG-01",
        "gateway": "10.10.120.1",
        "gatewayNode": "汇聚三层交换机",
        "reserve": "20%",
        "expand": "按监控点位扩容",
        "note": "与控制区 ACL 隔离"
      },
      {
        "zone": "基础控制区",
        "type": "控制网段",
        "id": "VLAN 130 / 10.10.130.0/24",
        "mode": "固定地址",
        "usage": "PLC 控制通信",
        "count": "48",
        "objectType": "PLC、远程 IO、HMI",
        "capacityBasis": "按产线控制节点统计",
        "fixed": "PLC-01",
        "gateway": "10.10.130.1",
        "gatewayNode": "控制区三层网关",
        "reserve": "30%",
        "expand": "按新增工位与设备扩容",
        "note": "控制面广播域独立"
      }
    ],
    "accessRecords": [
      {
        "object": "PLC-01",
        "type": "有线",
        "scope": "总装车间与信息中心",
        "limit": "低时延",
        "reason": "控制层固定接入",
        "note": "百兆工业以太网接入"
      },
      {
        "object": "ENG-01",
        "type": "有线",
        "scope": "总装车间与信息中心",
        "limit": "仅维护窗口开放",
        "reason": "工程维护与故障诊断",
        "note": "通过监控操作区受控接入"
      }
    ],
    "techSelectionRecords": [
      {
        "name": "MES 主干承载技术",
        "category": "有线承载技术",
        "technology": "标准工业以太网",
        "scopeType": "区域",
        "scopeTarget": "信息处理区",
        "scopeNote": "承载 MES、历史库与信息中心业务服务器之间的主干通信",
        "goal": "满足上层业务协同、现网继承与扩容需求",
        "reason": "现网已有工业以太网主干，改造阶段优先继承主干结构",
        "alternative": "光纤",
        "alternativeReason": "当前主干已包含光纤段，承载技术核心仍为以太网体系",
        "constraint": "主干保持核心汇聚结构，不在本阶段引入全新承载体系",
        "confirmStatus": "业主已确认",
        "note": "结合现网地址规则和主干链路保留策略实施"
      },
      {
        "name": "信息处理区与监控操作区边界控制",
        "category": "边界访问技术",
        "technology": "工业防火墙",
        "scopeType": "通道",
        "scopeTarget": "信息处理区 → 监控操作区",
        "scopeNote": "用于 MES、历史库与监控区之间的受控互联",
        "goal": "满足跨区访问白名单、审计与会话控制要求",
        "reason": "业务存在必要跨区互联，但不允许形成无边界直通",
        "alternative": "VPN",
        "alternativeReason": "该场景为厂内跨区互联，不以远程隧道为主",
        "constraint": "边界设备需双机部署，并纳入审计与变更控制",
        "confirmStatus": "业主已确认",
        "note": "边界策略以白名单和最小开放为原则"
      },
      {
        "name": "监控操作区到基础控制区控制承载",
        "category": "实时/确定性技术",
        "technology": "标准工业以太网",
        "scopeType": "区域",
        "scopeTarget": "基础控制区",
        "scopeNote": "用于 PLC 与 SCADA 之间的受限控制与状态采集",
        "goal": "满足毫秒级控制采集与现场维护可控需求",
        "reason": "当前控制节拍与对象规模下，标准工业以太网足以支撑实时控制采集",
        "alternative": "TSN",
        "alternativeReason": "当前尚未形成需要更高确定性统一时钟体系的必要性",
        "constraint": "控制链路与维护链路需逻辑分离，控制口禁止办公侧接入",
        "confirmStatus": "方案建议",
        "note": "若未来引入更多协同控制单元，可再评估更高确定性方案"
      },
      {
        "name": "监控区时间同步策略",
        "category": "时间同步技术",
        "technology": "NTP",
        "scopeType": "区域",
        "scopeTarget": "监控操作区",
        "scopeNote": "用于 SCADA、历史库与工程师站之间的时间统一",
        "goal": "满足告警、趋势和追溯数据时间一致性要求",
        "reason": "当前项目主要需求为监控、追溯和审计一致性，NTP 已满足要求",
        "alternative": "PTP",
        "alternativeReason": "当前场景不以高精度运动控制为核心，不强制引入 PTP",
        "constraint": "时间源应统一部署在监控操作区或信息处理区受控节点",
        "confirmStatus": "方案建议",
        "note": "若未来增加高精度协同控制，再评估 PTP 体系"
      }
    ],
    "selectionRecords": [
      {
        "object": "SCADA-01",
        "demand": "千兆上联 / 三层汇聚",
        "capability": "三层转发 / ACL",
        "result": "工业三层交换机",
        "reason": "满足监控区汇聚与隔离需求",
        "note": "支持环网与 QoS"
      },
      {
        "object": "ENG-01",
        "demand": "区域边界控制 / 白名单",
        "capability": "工业协议识别 / NAT / VPN",
        "result": "工业防火墙",
        "reason": "实现信息处理区与监控操作区边界隔离",
        "note": "支持只读审计日志"
      },
      {
        "object": "MES-01",
        "demand": "核心汇聚与地址网关能力",
        "capability": "三层路由 / VLAN 网关 / 冗余",
        "result": "工业核心交换机",
        "reason": "承载信息处理区与主干互联",
        "note": "需支持现网地址继承与扩容"
      }
    ],
    "deploymentRecords": [
      {
        "object": "SCADA-01",
        "location": "总装车间与信息中心",
        "install": "机柜",
        "cabling": "光纤主干 + 网线支线",
        "requirement": "维护方便",
        "note": "部署于车间控制室机柜"
      },
      {
        "object": "SCADA-01",
        "location": "总装车间与信息中心",
        "install": "机柜",
        "cabling": "双上联光纤",
        "requirement": "位于信息中心与车间边界",
        "note": "与核心交换机邻接部署"
      },
      {
        "object": "MES-01",
        "location": "总装车间与信息中心",
        "install": "机柜",
        "cabling": "主干光纤 + 信息中心配线",
        "requirement": "承载现网主干与 VLAN 网关",
        "note": "建议部署于信息中心核心机柜"
      }
    ],
    "linkRecords": [
      {
        "source": "MES-01",
        "target": "SCADA-01",
        "scene": "MES下发工单",
        "type": "电口",
        "role": "接入链路",
        "redundant": "否",
        "sourceLocation": "总装车间与信息中心",
        "targetLocation": "总装车间与信息中心",
        "medium": "千兆电口",
        "note": "服务器接入核心区"
      },
      {
        "source": "HIST-01",
        "target": "MES-01",
        "scene": "历史库汇总",
        "type": "电口",
        "role": "接入链路",
        "redundant": "否",
        "sourceLocation": "总装车间与信息中心",
        "targetLocation": "总装车间与信息中心",
        "medium": "千兆电口",
        "note": "历史库接入信息处理区"
      },
      {
        "source": "SCADA-01",
        "target": "PLC-01",
        "scene": "SCADA采集PLC",
        "type": "电口",
        "role": "接入链路",
        "redundant": "是",
        "sourceLocation": "总装车间与信息中心",
        "targetLocation": "总装车间与信息中心",
        "medium": "千兆电口",
        "note": "双上联到监控汇聚"
      },
      {
        "source": "ENG-01",
        "target": "SCADA-01",
        "scene": "SCADA采集PLC",
        "type": "电口",
        "role": "管理链路",
        "redundant": "否",
        "sourceLocation": "总装车间与信息中心",
        "targetLocation": "总装车间与信息中心",
        "medium": "千兆电口",
        "note": "维护站通过监控区接入"
      },
      {
        "source": "PLC-01",
        "target": "HMI-01",
        "scene": "SCADA采集PLC",
        "type": "电口",
        "role": "控制链路",
        "redundant": "否",
        "sourceLocation": "总装车间与信息中心",
        "targetLocation": "总装车间与信息中心",
        "medium": "百兆电口",
        "note": "主控制链路"
      }
    ]
  },
  "fmcs": {
    "projectRecords": [
      {
        "name": "半导体工厂FMCS统一监控网络建设项目",
        "customer": "某半导体制造企业",
        "industry": "电子半导体",
        "scope": "单厂区",
        "goal": "新建",
        "delivery": "应用概要 / 设计概要 / 网络拓扑 / IP 规划 / 部署建议 / 实施切换建议",
        "owner": "公用工程负责人",
        "confirmStatus": "业主已确认"
      }
    ],
    "overviewRecords": [
      {
        "name": "动力站与洁净厂房",
        "space": "1 个厂区 / 动力站 / 洁净厂房 / 中央机房",
        "distribution": "跨楼栋",
        "cross": "跨车间",
        "scale": "大型（6 个子系统、120+ 点位、16 台网络设备）",
        "objectCount": "约 220 台现场与网络对象",
        "keyCount": "PLC 36 / 服务器 4 / 网络设备 16 / 监控终端 12",
        "growth": "未来 3 年扩容约 25%",
        "source": "设计图纸",
        "type": "单厂区",
        "phase": "首期",
        "category": "跨楼栋",
        "existingNetwork": "部分子系统控制网络已投运",
        "inheritance": "保留既有子系统控制网与命名习惯",
        "note": "动力站、洁净厂房与中央机房之间采用环形光纤主干"
      }
    ],
    "sceneRecords": [
      {
        "name": "FMCS汇聚监控",
        "mode": "多区域协同",
        "source": "子系统PLC-01",
        "target": "FMCS-Server",
        "purpose": "生产数据",
        "medium": "有线",
        "continuity": "高",
        "interface": "子系统采集接口",
        "protocol": "Modbus TCP / OPC UA",
        "traffic": "周期采集与状态上送",
        "priority": "首期必须",
        "note": "公用工程子系统状态需统一上传 FMCS"
      },
      {
        "name": "报警联动",
        "mode": "多区域协同",
        "source": "FMCS-Server",
        "target": "BAS-01",
        "purpose": "生产数据",
        "medium": "有线",
        "continuity": "中",
        "interface": "北向告警接口",
        "protocol": "OPC UA / HTTPS",
        "traffic": "告警事件与状态同步",
        "priority": "首期建议",
        "note": "关键告警需同步至楼宇与安环平台"
      },
      {
        "name": "工程维护",
        "mode": "多区域协同",
        "source": "ENG-FMCS-01",
        "target": "子系统PLC-01",
        "purpose": "控制",
        "medium": "有线",
        "continuity": "中",
        "interface": "维护调试接口",
        "protocol": "厂商私有协议 / HTTPS",
        "traffic": "按需维护与诊断流量",
        "priority": "待业主确认",
        "note": "维护期间由授权工程站进行参数下发与诊断"
      }
    ],
    "assetRecords": [
      {
        "name": "FMCS-Server",
        "type": "服务器",
        "system": "FMCS",
        "location": "动力站与洁净厂房",
        "level": "Level 3",
        "status": "新建",
        "access": "有线",
        "criticality": "高",
        "count": "2",
        "planCount": "3",
        "addressing": "固定地址",
        "countSource": "设计图纸",
        "protocol": "HTTPS / OPC UA / SQL",
        "traffic": "监控汇聚、告警处理与北向转发",
        "note": "部署在中央机房虚拟化集群"
      },
      {
        "name": "HIST-FMCS-01",
        "type": "历史数据库",
        "system": "FMCS历史库",
        "location": "动力站与洁净厂房",
        "level": "Level 3",
        "status": "新建",
        "access": "有线",
        "criticality": "中",
        "count": "1",
        "planCount": "2",
        "addressing": "固定地址",
        "countSource": "设计图纸",
        "protocol": "SQL",
        "traffic": "趋势、报警与能耗数据入库",
        "note": "存储趋势、报警与能耗数据"
      },
      {
        "name": "ENG-FMCS-01",
        "type": "工程师站",
        "system": "FMCS维护平台",
        "location": "动力站与洁净厂房",
        "level": "Level 3",
        "status": "新建",
        "access": "有线",
        "criticality": "高",
        "count": "3",
        "planCount": "4",
        "addressing": "固定地址",
        "countSource": "现场调研",
        "protocol": "厂商维护协议 / HTTPS",
        "traffic": "按需维护与诊断流量",
        "note": "维护工作站，受控开放"
      },
      {
        "name": "子系统PLC-01",
        "type": "PLC",
        "system": "公用工程控制系统",
        "location": "动力站与洁净厂房",
        "level": "Level 1",
        "status": "现有",
        "access": "有线",
        "criticality": "高",
        "count": "36",
        "planCount": "48",
        "addressing": "固定地址",
        "countSource": "设备台账",
        "protocol": "Modbus TCP / BACnet / 厂商协议",
        "traffic": "状态采集与控制联动",
        "note": "冷机、纯水、废气等子系统控制器代表点"
      },
      {
        "name": "BAS-01",
        "type": "服务器",
        "system": "楼宇系统",
        "location": "动力站与洁净厂房",
        "level": "Level 4",
        "status": "现有",
        "access": "有线",
        "criticality": "中",
        "count": "1",
        "planCount": "1",
        "addressing": "固定地址",
        "countSource": "设备台账",
        "protocol": "OPC UA / HTTPS",
        "traffic": "告警与汇总信息同步",
        "note": "仅接收告警与汇总信息"
      }
    ],
    "secScenarioRecords": [
      {
        "name": "多子系统集中监控带来的横向扩散风险",
        "type": "跨区访问",
        "scope": "FMCS-Server / 子系统PLC-01",
        "remote": "受控",
        "external": "无",
        "note": "需限制不同公用工程系统之间横向访问"
      },
      {
        "name": "工程维护权限滥用",
        "type": "远程维护",
        "scope": "ENG-FMCS-01",
        "remote": "按需",
        "external": "第三方服务商",
        "note": "维护站只能在授权窗口访问指定 PLC"
      }
    ],
    "secConsequenceRecords": [
      {
        "name": "子系统PLC-01",
        "type": "停产",
        "impact": "公用工程波动影响洁净生产",
        "severity": "高",
        "recovery": "需联动排查并恢复稳定供给",
        "note": "误操作可导致动力站与洁净厂房联动异常"
      }
    ],
    "secExposureRecords": [
      {
        "name": "ENG-FMCS-01",
        "type": "远程访问",
        "source": "堡垒机远程维护 / FMCS 与 BAS 跨系统同步 / 系统集成商维护 / 月度按需",
        "control": "双因素认证 + 会话留痕 + 审批",
        "risk": "高",
        "note": "远程维护需双因素认证，维护会话须留痕并经业主审批"
      }
    ],
    "secBaselineRecords": [
      {
        "type": "平台安全基线",
        "object": "FMCS-Server",
        "status": "拟新建统一平台",
        "evidence": "平台与边界能力尚在方案阶段",
        "gap": "边界设备、审计与 VLAN 规划待补齐",
        "note": "需同步考虑厂务运维需求"
      }
    ],
    "secLimitRecords": [
      {
        "name": "子系统控制访问限制",
        "type": "访问限制",
        "object": "子系统PLC-01",
        "required": "是",
        "note": "禁止来自楼宇和办公网络的直达访问；控制器只允许 FMCS 监控区受控访问；维护站经堡垒与白名单跳转"
      }
    ],
    "secKeyRecords": [
      {
        "name": "FMCS-Server",
        "type": "设备",
        "reason": "监控操作区 ↔ 基础控制区关键边界",
        "focus": "ACL / 工业协议白名单 / 日志审计",
        "priority": "高",
        "note": "各子系统统一接入监控区边界"
      }
    ],
    "envRecords": [
      {
        "topic": "动力站与洁净厂房",
        "interference": "动力站高温高湿、洁净区布线规范严格",
        "install": "现场设备选工业级并分区布线",
        "distance": "动力站与中央机房跨楼栋",
        "medium": "光纤主干 + 网线支线",
        "power": "机房双路供电",
        "wireless": "不建议",
        "note": "动力站机柜需加强散热"
      },
      {
        "topic": "动力站与洁净厂房",
        "interference": "环境稳定",
        "install": "核心与汇聚采用光纤冗余",
        "distance": "楼栋间已有光纤主干",
        "medium": "光纤主干",
        "power": "常规供电",
        "wireless": "不涉及",
        "note": "统一走弱电桥架"
      },
      {
        "topic": "动力站与洁净厂房",
        "interference": "第三方维护与多子系统联调场景频繁",
        "install": "维护接入统一经堡垒机与监控区入口",
        "distance": "维护路径经 FMCS 监控区转发",
        "medium": "有线为主",
        "power": "标准机柜供电",
        "wireless": "默认关闭",
        "note": "需满足审批、留痕与回退要求"
      }
    ],
    "constraintRecords": [
      {
        "name": "利旧要求",
        "type": "现网继承",
        "required": "是",
        "scope": "动力站与洁净厂房",
        "existing": "既有 Modbus TCP / BACnet 接口继承",
        "ops": "按子系统逐步接入",
        "acceptance": "既有厂务运行不受影响",
        "outage": "单子系统切换不超过 2 小时",
        "owner": "业主公用工程团队 / 集成商",
        "note": "改造期不得影响现有厂务运行"
      },
      {
        "name": "实施窗口",
        "type": "停机窗口",
        "required": "是",
        "scope": "动力站与洁净厂房",
        "existing": "每次切换最长 2 小时",
        "ops": "需先完成离线联调与旁路验证",
        "acceptance": "切换记录和联调记录齐全",
        "outage": "每次切换最长 2 小时",
        "owner": "业主公用工程团队 / 集成商",
        "note": "需先完成离线联调与旁路验证"
      }
    ],
    "principleRecords": [
      {
        "category": "区域划分思路",
        "main": "混合判断",
        "scope": "动力站与洁净厂房",
        "basis": "按功能域与风险边界划分监控区、控制区、外部接口区",
        "desc": "FMCS 平台、控制器与对外接口分区建设",
        "note": ""
      },
      {
        "category": "通道控制思路",
        "main": "优先按业务单元",
        "scope": "动力站与洁净厂房",
        "basis": "子系统监控、告警同步、维护访问各走独立通道",
        "desc": "跨区访问基于用途白名单控制",
        "note": ""
      },
      {
        "category": "地址分段思路",
        "main": "优先按运维责任",
        "scope": "动力站与洁净厂房",
        "basis": "不同子系统、平台区、维护区独立分段",
        "desc": "便于运维、审计与扩容",
        "note": ""
      }
    ],
    "zoneRecords": [
      {
        "name": "FMCS监控区",
        "type": "监控操作区",
        "object": "FMCS-Server",
        "main": "业务单元",
        "support": "历史库 / 工程师站",
        "legacy": "可与现网并行建设",
        "level": "高",
        "boundaryRole": "关键边界区域",
        "scope": "动力站与洁净厂房",
        "note": "承载 FMCS 服务、历史库与工程维护站"
      },
      {
        "name": "公用工程控制区",
        "type": "基础控制区",
        "object": "子系统PLC-01",
        "main": "风险边界",
        "support": "远程 IO / 控制柜",
        "legacy": "子系统控制器利旧",
        "level": "高",
        "boundaryRole": "内部区域",
        "scope": "动力站与洁净厂房",
        "note": "承载动力站与洁净厂房控制器"
      },
      {
        "name": "外部接口区",
        "type": "信息处理区",
        "object": "BAS-01",
        "main": "业务单元",
        "support": "上层管理系统",
        "legacy": "既有楼宇系统接口保留",
        "level": "中",
        "boundaryRole": "外部接口边界",
        "scope": "动力站与洁净厂房",
        "note": "承载 BAS、能耗与报表接口"
      }
    ],
    "conduitRecords": [
      {
        "source": "公用工程控制区",
        "target": "FMCS监控区",
        "scene": "FMCS汇聚监控",
        "purpose": "数据采集",
        "direction": "双向",
        "medium": "有线",
        "control": "受控开放",
        "delay": "毫秒级",
        "criticality": "高",
        "note": "控制器到 FMCS 仅开放采集与必要控制端口"
      },
      {
        "source": "FMCS监控区",
        "target": "外部接口区",
        "scene": "报警联动",
        "purpose": "数据采集",
        "direction": "单向",
        "medium": "有线",
        "control": "经边界设备开放",
        "delay": "普通",
        "criticality": "中",
        "note": "告警与报表数据单向同步"
      },
      {
        "source": "FMCS监控区",
        "target": "公用工程控制区",
        "scene": "工程维护",
        "purpose": "控制",
        "direction": "受限双向",
        "medium": "有线",
        "control": "受控开放",
        "delay": "普通",
        "criticality": "中",
        "note": "维护访问经堡垒与授权窗口控制"
      }
    ],
    "interconnectRecords": [
      {
        "source": "公用工程控制区",
        "target": "FMCS监控区",
        "structure": "经汇聚三层网关互联",
        "boundary": "工业三层交换机",
        "dmz": "否",
        "direct": "禁止跨子系统横向直通",
        "control": "ACL + 工业协议白名单",
        "note": "各子系统在控制区内部再细分 VLAN"
      },
      {
        "source": "FMCS监控区",
        "target": "外部接口区",
        "structure": "经工业防火墙互联",
        "boundary": "工业防火墙",
        "dmz": "是",
        "direct": "通过 DMZ / 代理服务转发",
        "control": "白名单 + 日志审计",
        "note": "对上层系统仅开放报表与告警接口"
      }
    ],
    "topologyRecords": [
      {
        "object": "FMCS监控主干网络",
        "type": "混合型",
        "backbone": "中央机房双核心汇聚至各公用工程站房",
        "access": "各子系统控制器与监控终端通过站房交换节点接入",
        "scope": "动力站与洁净厂房",
        "basis": "多站房、多系统汇聚，主干与站房边界需清晰",
        "tech": "光纤主干 + 工业防火墙边界控制",
        "note": "各站房保持相对独立，统一回到监控中心"
      },
      {
        "object": "站房到监控中心上联结构",
        "type": "星型",
        "backbone": "各站房汇聚节点通过光纤主干上联 FMCS 监控中心",
        "access": "站房内部对象不直接跨站房互联",
        "scope": "各站房至中央机房",
        "basis": "跨站房距离长、维护责任分离、避免横向无序互联",
        "tech": "光纤主干 + 边界白名单 + 必要时 NAT 转换",
        "note": "所有站房通信统一上联监控中心，不允许站房之间直接横向互通"
      }
    ],
    "layerRecords": [
      {
        "object": "FMCS主干网络",
        "mode": "二三层混合",
        "structure": "核心 / 汇聚 / 接入",
        "scope": "中央机房到各动力站点",
        "policy": "平台区三层、控制区二层隔离、跨区走汇聚网关",
        "note": "楼栋间环形光纤，站点内星型接入"
      }
    ],
    "performanceRecords": [
      {
        "object": "FMCS-Server",
        "service": "多子系统采集",
        "delay": "毫秒级",
        "bandwidth": "千兆",
        "risk": "中",
        "note": "关键控制点需保证毫秒级采集"
      },
      {
        "object": "BAS-01",
        "service": "报警联动",
        "delay": "普通",
        "bandwidth": "百兆",
        "risk": "低",
        "note": "报表与告警可批量同步"
      }
    ],
    "stabilityRecords": [
      {
        "object": "公用工程控制区",
        "risk": "子系统间广播干扰",
        "impact": "多站点",
        "control": "按子系统细分 VLAN",
        "maintain": "分系统维护窗口",
        "note": "不同动力子系统间禁止二层互通"
      },
      {
        "object": "FMCS监控区",
        "risk": "平台集中导致故障面扩大",
        "impact": "全厂",
        "control": "双机热备与快照备份",
        "maintain": "夜间维护窗口",
        "note": "平台故障需快速切换"
      }
    ],
    "redundancyRecords": [
      {
        "object": "FMCS-Server",
        "type": "设备冗余",
        "structure": "双核心堆叠",
        "required": "是",
        "switch": "秒级恢复",
        "note": "中央机房双核心"
      },
      {
        "object": "FMCS-Server",
        "type": "服务器冗余",
        "structure": "虚拟化 HA",
        "required": "是",
        "switch": "分钟级恢复",
        "note": "关键服务双机热备"
      },
      {
        "object": "接入交换机-01",
        "type": "链路冗余",
        "structure": "双上联环网",
        "required": "是",
        "switch": "秒级恢复",
        "note": "站点侧光纤双上联"
      }
    ],
    "segRecords": [
      {
        "zone": "FMCS监控区",
        "type": "监控平台网段",
        "id": "VLAN 210 / 10.20.210.0/24",
        "mode": "固定地址",
        "usage": "FMCS、历史库、维护站",
        "count": "48",
        "objectType": "服务器、工程站",
        "capacityBasis": "按平台与维护终端数量统计",
        "fixed": "FMCS-Server / HIST-FMCS-01 / ENG-FMCS-01",
        "gateway": "10.20.210.1",
        "gatewayNode": "核心三层交换机",
        "reserve": "30%",
        "expand": "按新增子系统与运维终端扩容",
        "note": "平台区统一地址段"
      },
      {
        "zone": "公用工程控制区",
        "type": "控制网段",
        "id": "VLAN 220 / 10.20.220.0/23",
        "mode": "固定地址",
        "usage": "各子系统 PLC 与远程 IO",
        "count": "120",
        "objectType": "PLC、控制柜、远程 IO",
        "capacityBasis": "按 6 个子系统控制点统计",
        "fixed": "子系统PLC-01",
        "gateway": "10.20.220.1",
        "gatewayNode": "汇聚三层交换机",
        "reserve": "40%",
        "expand": "按新增工艺站点扩容",
        "note": "可再细分子系统子网"
      },
      {
        "zone": "外部接口区",
        "type": "接口网段",
        "id": "VLAN 230 / 10.20.230.0/24",
        "mode": "固定地址",
        "usage": "BAS / 报表 / 告警接口",
        "count": "20",
        "objectType": "接口服务器、网关",
        "capacityBasis": "按外部接口点位统计",
        "fixed": "BAS-01",
        "gateway": "10.20.230.1",
        "gatewayNode": "工业防火墙内侧网关",
        "reserve": "20%",
        "expand": "按上层系统接口增加扩容",
        "note": "通过 DMZ 受控开放"
      }
    ],
    "accessRecords": [
      {
        "object": "子系统PLC-01",
        "type": "有线",
        "scope": "动力站与洁净厂房",
        "limit": "稳定优先",
        "reason": "固定监控点",
        "note": "百兆工业接入"
      },
      {
        "object": "ENG-FMCS-01",
        "type": "有线",
        "scope": "动力站与洁净厂房",
        "limit": "仅授权窗口接入",
        "reason": "工程维护与调试",
        "note": "经堡垒机和监控区接入"
      }
    ],
    "techSelectionRecords": [
      {
        "name": "FMCS主干承载技术",
        "category": "有线承载技术",
        "technology": "光纤",
        "scopeType": "通道",
        "scopeTarget": "监控操作区 → 信息处理区",
        "scopeNote": "用于中央控制室到各站点汇聚主干",
        "goal": "满足站点分散部署下的稳定主干承载",
        "reason": "动力站、洁净厂房与中央控制室之间距离较长，光纤主干更稳妥",
        "alternative": "标准工业以太网",
        "alternativeReason": "长距离主干链路更适合光纤而非电口主承载",
        "constraint": "网络设计需明确主干与站点汇聚关系，工程设计需按光纤主干组织布线",
        "confirmStatus": "业主已确认",
        "note": "主干链路建议双路径组织"
      },
      {
        "name": "FMCS运维访问控制",
        "category": "边界访问技术",
        "technology": "堡垒机",
        "scopeType": "对象",
        "scopeTarget": "堡垒机 / 维护审计平台",
        "scopeNote": "统一承接第三方维护访问",
        "goal": "满足统一维护入口和会话审计要求",
        "reason": "FMCS 多系统联调和第三方维护场景复杂，需集中纳管",
        "alternative": "VPN",
        "alternativeReason": "仅使用 VPN 无法完整覆盖审批与审计诉求",
        "constraint": "工程设计需保留统一运维入口，远程维护不得绕过审计平台",
        "confirmStatus": "业主已确认",
        "note": "与工业防火墙协同使用"
      },
      {
        "name": "FMCS边界控制",
        "category": "边界访问技术",
        "technology": "工业防火墙",
        "scopeType": "通道",
        "scopeTarget": "接口区 → 监控操作区",
        "scopeNote": "用于对接 BAS 与上层系统的受控开放",
        "goal": "满足跨系统受控访问与边界审计",
        "reason": "FMCS 需要与其他平台交互，但不应形成隐式互通",
        "alternative": "VPN",
        "alternativeReason": "VPN 不适合作为区域边界主控制设备",
        "constraint": "网络拓扑需明确边界位置，工程设计需落实白名单和日志策略",
        "confirmStatus": "业主已确认",
        "note": "建议与 DMZ 规划同步考虑"
      },
      {
        "name": "重复地址互通转换",
        "category": "边界访问技术",
        "technology": "NAT",
        "scopeType": "通道",
        "scopeTarget": "公用工程控制区 → FMCS监控区",
        "scopeNote": "用于处理不同子系统控制器使用重复地址但需统一接入 FMCS 的场景",
        "goal": "满足重复 IP 子系统受控互通与地址隔离需求",
        "reason": "公用工程子系统经常存在厂商默认地址重复，直接互通会产生冲突",
        "alternative": "工业防火墙",
        "alternativeReason": "工业防火墙可提供边界控制，但重复地址转换仍需 NAT 能力配合",
        "constraint": "NAT 映射关系需纳入 IP 规划和运维台账，禁止现场临时口头约定",
        "confirmStatus": "方案建议",
        "note": "适用于多套 skid、成套设备或第三方子系统重复地址汇聚接入场景"
      }
    ],
    "selectionRecords": [
      {
        "object": "FMCS-Server",
        "demand": "三层 / 千兆 / 高可靠",
        "capability": "双上联 / ACL / 工业等级",
        "result": "工业核心交换机",
        "reason": "满足 FMCS 汇聚与隔离要求",
        "note": "支持双核心堆叠"
      },
      {
        "object": "HIST-FMCS-01",
        "demand": "DMZ / 边界控制 / 审计",
        "capability": "白名单 / 日志 / NAT",
        "result": "工业防火墙",
        "reason": "对接 BAS 与上层系统需受控开放",
        "note": "支持 DMZ 接口"
      },
      {
        "object": "子系统PLC-01",
        "demand": "工业级 / 光纤双上联",
        "capability": "环网 / 工业防护",
        "result": "工业接入交换机",
        "reason": "满足站点现场接入与冗余需求",
        "note": "支持站点侧环网"
      },
      {
        "object": "ENG-FMCS-01",
        "demand": "统一维护入口与会话审计",
        "capability": "审批 / 留痕 / 双因素认证",
        "result": "运维审计平台",
        "reason": "第三方维护与多系统联调需统一纳管",
        "note": "维护访问统一由平台转发"
      }
    ],
    "deploymentRecords": [
      {
        "object": "FMCS-Server",
        "location": "动力站与洁净厂房",
        "install": "机柜",
        "cabling": "光纤主干",
        "requirement": "集中运维",
        "note": "部署于中央机房虚拟化平台"
      },
      {
        "object": "HIST-FMCS-01",
        "location": "动力站与洁净厂房",
        "install": "机柜",
        "cabling": "双上联光纤",
        "requirement": "位于监控区与接口区边界",
        "note": "与核心交换机同柜部署"
      },
      {
        "object": "子系统PLC-01",
        "location": "动力站与洁净厂房",
        "install": "壁挂机柜",
        "cabling": "现场屏蔽双绞线 + 光纤上联",
        "requirement": "靠近各公用工程控制柜",
        "note": "动力站与洁净区分散部署"
      }
    ],
    "linkRecords": [
      {
        "source": "子系统PLC-01",
        "target": "FMCS-Server",
        "scene": "FMCS汇聚监控",
        "type": "电口",
        "role": "接入链路",
        "redundant": "否",
        "sourceLocation": "动力站与洁净厂房",
        "targetLocation": "动力站与洁净厂房",
        "medium": "百兆电口",
        "note": "子系统控制器接入"
      },
      {
        "source": "FMCS-Server",
        "target": "BAS-01",
        "scene": "FMCS汇聚监控",
        "type": "光口",
        "role": "骨干链路",
        "redundant": "是",
        "sourceLocation": "动力站与洁净厂房",
        "targetLocation": "动力站与洁净厂房",
        "medium": "千兆光纤",
        "note": "双上联回汇聚"
      },
      {
        "source": "BAS-01",
        "target": "HIST-FMCS-01",
        "scene": "FMCS汇聚监控",
        "type": "光口",
        "role": "骨干链路",
        "redundant": "是",
        "sourceLocation": "动力站与洁净厂房",
        "targetLocation": "动力站与洁净厂房",
        "medium": "万兆光纤",
        "note": "机房汇聚到核心"
      },
      {
        "source": "FMCS-Server",
        "target": "HIST-FMCS-01",
        "scene": "报警联动",
        "type": "电口",
        "role": "接入链路",
        "redundant": "是",
        "sourceLocation": "动力站与洁净厂房",
        "targetLocation": "动力站与洁净厂房",
        "medium": "千兆电口",
        "note": "平台服务器双网口"
      },
      {
        "source": "ENG-FMCS-01",
        "target": "FMCS-Server",
        "scene": "工程维护",
        "type": "电口",
        "role": "管理链路",
        "redundant": "否",
        "sourceLocation": "动力站与洁净厂房",
        "targetLocation": "动力站与洁净厂房",
        "medium": "千兆电口",
        "note": "维护站管理接入"
      },
      {
        "source": "BAS-01",
        "target": "FMCS-Server",
        "scene": "FMCS汇聚监控",
        "type": "光口",
        "role": "骨干链路",
        "redundant": "是",
        "sourceLocation": "动力站与洁净厂房",
        "targetLocation": "中央机房",
        "medium": "千兆光纤",
        "note": "站房汇聚数据统一回传至 FMCS 监控中心"
      }
    ]
  },
  "field": {
    "projectRecords": [
      {
        "name": "现场设备控制网络项目",
        "customer": "某装备制造客户",
        "industry": "离散制造",
        "scope": "单车间",
        "goal": "新建",
        "delivery": "应用概要 / 设计概要 / 网络拓扑 / IP 规划 / 现场实施说明 / 地址标识建议",
        "owner": "自动化负责人",
        "confirmStatus": "业主已确认"
      }
    ],
    "overviewRecords": [
      {
        "name": "焊装产线现场",
        "space": "1 个车间 / 1 条产线",
        "distribution": "集中部署",
        "cross": "无",
        "scale": "小型（12 个控制点、4 个操作位、3 面控制柜）",
        "objectCount": "约 35 台现场与网络对象",
        "keyCount": "PLC 2 / HMI 4 / 接入交换机 3 / 工程师终端 1",
        "growth": "未来 3 年扩容约 20%",
        "source": "现场盘点",
        "existingNetwork": "新建独立控制网络",
        "inheritance": "沿用现有 PLC / HMI 命名规则",
        "type": "单车间",
        "phase": "一次到位",
        "category": "集中部署",
        "note": "控制柜沿产线分布，线体长度约 80 米"
      }
    ],
    "sceneRecords": [
      {
        "name": "PLC与HMI交互",
        "mode": "单线独立",
        "source": "HMI-01",
        "target": "PLC-01",
        "purpose": "控制",
        "medium": "有线",
        "continuity": "高",
        "traffic": "参数下发、状态显示与报警确认",
        "interface": "HMI控制接口",
        "protocol": "Profinet / 厂商协议",
        "priority": "首期必须",
        "note": "HMI 负责参数下发、状态显示与报警确认"
      },
      {
        "name": "维护笔记本接入",
        "mode": "单线独立",
        "source": "ENG-LAP-01",
        "target": "PLC-01",
        "purpose": "控制",
        "medium": "有线",
        "continuity": "中",
        "traffic": "按需调试与诊断",
        "interface": "维护调试口",
        "protocol": "厂商维护协议",
        "priority": "待业主确认",
        "note": "仅在调试与故障处理窗口接入"
      }
    ],
    "assetRecords": [
      {
        "name": "PLC-01",
        "type": "PLC",
        "system": "现场控制系统",
        "location": "焊装产线现场",
        "level": "Level 1",
        "status": "现有",
        "access": "有线",
        "criticality": "高",
        "count": "2",
        "planCount": "3",
        "addressing": "固定地址",
        "countSource": "现场盘点",
        "protocol": "Profinet",
        "traffic": "实时控制报文",
        "note": "焊装主线控制 PLC"
      },
      {
        "name": "HMI-01",
        "type": "HMI",
        "system": "现场控制系统",
        "location": "焊装产线现场",
        "level": "Level 2",
        "status": "现有",
        "access": "有线",
        "criticality": "中",
        "count": "4",
        "planCount": "6",
        "addressing": "固定地址",
        "countSource": "现场盘点",
        "protocol": "HMI专用协议",
        "traffic": "操作与告警交互",
        "note": "焊装工位线边操作面板"
      },
      {
        "name": "接入交换机-01",
        "type": "交换机",
        "system": "现场设备网络",
        "location": "焊装产线现场",
        "level": "Level 2",
        "status": "新增",
        "access": "有线",
        "criticality": "高",
        "count": "3",
        "planCount": "4",
        "addressing": "固定地址",
        "countSource": "设计图纸",
        "protocol": "交换 / VLAN",
        "traffic": "控制与维护流量汇聚",
        "note": "焊装产线工业导轨交换机"
      },
      {
        "name": "ENG-LAP-01",
        "type": "工程师站",
        "system": "维护终端",
        "location": "焊装产线现场",
        "level": "Level 2",
        "status": "现有",
        "access": "有线",
        "criticality": "中",
        "count": "1",
        "planCount": "2",
        "addressing": "固定地址",
        "countSource": "现场调研",
        "protocol": "维护协议 / HTTPS",
        "traffic": "按需维护流量",
        "note": "焊装产线维护笔记本经授权后接入"
      }
    ],
    "secScenarioRecords": [
      {
        "name": "维护终端误接入控制网",
        "type": "本地维护",
        "scope": "ENG-LAP-01",
        "remote": "本地",
        "external": "设备厂家",
        "note": "需限制维护口与授权时间"
      },
      {
        "name": "现场误插办公终端",
        "type": "误接入",
        "scope": "接入交换机-01",
        "remote": "无",
        "external": "无",
        "note": "需端口标识和端口绑定"
      }
    ],
    "secConsequenceRecords": [
      {
        "name": "PLC-01",
        "type": "停产",
        "impact": "单产线停机",
        "severity": "高",
        "recovery": "需现场恢复与重新联机",
        "note": "控制网异常会造成装配节拍中断"
      }
    ],
    "secExposureRecords": [
      {
        "name": "ENG-LAP-01",
        "type": "本地访问",
        "source": "本地维护 / 无跨区访问 / 设备厂家现场维护 / 按需",
        "control": "授权窗口 + 台账登记",
        "risk": "中",
        "note": "维护口平时关闭"
      }
    ],
    "secBaselineRecords": [
      {
        "type": "网络隔离基线",
        "object": "PLC-01",
        "status": "新建独立网络",
        "evidence": "当前维护口与地址策略未完全明确",
        "gap": "缺少维护端口和地址规划定义",
        "note": "需在原型中补齐维护接入逻辑"
      }
    ],
    "secLimitRecords": [
      {
        "name": "控制网接入限制",
        "type": "访问限制",
        "object": "PLC-01",
        "required": "是",
        "note": "禁止任何办公终端直接接入；控制网络只服务现场设备与授权维护；维护终端接入后需登记"
      }
    ],
    "secKeyRecords": [
      {
        "name": "ENG-LAP-01",
        "type": "设备",
        "reason": "ENG-LAP-01 ↔ PLC-01 关键受控点",
        "focus": "授权窗口 / 端口启停 / 台账登记",
        "priority": "中",
        "note": "调试完成后立即关闭"
      }
    ],
    "envRecords": [
      {
        "topic": "焊装产线现场",
        "interference": "布线距离短、但需防油污与振动",
        "install": "采用工业交换机与屏蔽双绞线",
        "distance": "产线长度约 80 米",
        "medium": "屏蔽双绞线",
        "power": "控制柜供电",
        "wireless": "不建议",
        "note": "控制柜附近需走线槽"
      },
      {
        "topic": "焊装产线现场",
        "interference": "维护口存在误插风险",
        "install": "维护口加标签并独立管理",
        "distance": "维护笔记本仅在控制柜附近接入",
        "medium": "维护跳线",
        "power": "临时维护供电",
        "wireless": "默认关闭",
        "note": "维护结束后需立即断开"
      }
    ],
    "constraintRecords": [
      {
        "name": "现场实施",
        "type": "停机窗口",
        "required": "是",
        "scope": "焊装产线现场",
        "existing": "控制柜布局既定不可调整",
        "ops": "维护窗口内实施",
        "acceptance": "现场调试记录与回退确认齐全",
        "outage": "单次不超过 2 小时",
        "owner": "自动化负责人 / 设备厂家",
        "note": "设备安装位置需贴近控制柜"
      },
      {
        "name": "地址规划",
        "type": "地址规划",
        "required": "是",
        "scope": "焊装产线现场",
        "existing": "产线设备命名沿用 PLC-01 / HMI-01",
        "ops": "地址分配需纳入运维台账",
        "acceptance": "地址表与现场标识一致",
        "outage": "地址切换需现场确认",
        "owner": "自动化负责人",
        "note": "便于后续运维台账管理"
      }
    ],
    "principleRecords": [
      {
        "category": "区域划分思路",
        "main": "优先按风险边界",
        "scope": "焊装产线现场",
        "basis": "控制网与维护接入分开控制",
        "desc": "控制区内部保持简单，减少不必要互联",
        "note": "维护口与控制口需物理或逻辑区分"
      },
      {
        "category": "网络分层思路",
        "main": "优先按物理区域",
        "scope": "焊装产线现场",
        "basis": "单产线、单交换机接入",
        "desc": "采用二层扁平结构，降低复杂度",
        "note": "优先减少现场排障复杂度"
      },
      {
        "category": "地址分段思路",
        "main": "优先按运维责任",
        "scope": "焊装产线现场",
        "basis": "控制设备固定地址、维护口单独管理",
        "desc": "便于现场排障和后续扩展",
        "note": "地址命名和标签需与控制柜一致"
      }
    ],
    "zoneRecords": [
      {
        "name": "现场控制区",
        "type": "基础控制区",
        "object": "PLC-01",
        "main": "风险边界",
        "support": "HMI 与维护终端",
        "legacy": "尽量保留",
        "level": "高",
        "boundaryRole": "内部区域",
        "scope": "焊装产线现场",
        "note": "单产线控制对象归属同一区域"
      }
    ],
    "conduitRecords": [
      {
        "source": "现场控制区",
        "target": "现场控制区",
        "scene": "PLC与HMI交互",
        "purpose": "控制",
        "direction": "受限双向",
        "medium": "有线",
        "control": "受控开放",
        "delay": "毫秒级",
        "criticality": "高",
        "note": "PLC 与 HMI 采用固定地址通信"
      },
      {
        "source": "现场控制区",
        "target": "现场控制区",
        "scene": "维护笔记本接入",
        "purpose": "控制",
        "direction": "受限双向",
        "medium": "有线",
        "control": "受控开放",
        "delay": "普通",
        "criticality": "中",
        "note": "维护端口仅在授权时开放"
      }
    ],
    "interconnectRecords": [
      {
        "source": "现场控制区",
        "target": "现场控制区",
        "structure": "交换机内部转发",
        "boundary": "无独立边界设备",
        "dmz": "否",
        "direct": "允许同区内部受控互通",
        "control": "端口隔离 + 维护口启停",
        "note": "单产线内部保持简单结构"
      }
    ],
    "topologyRecords": [
      {
        "object": "焊装产线控制网络",
        "type": "星型",
        "backbone": "单控制柜交换节点集中接入线边控制对象",
        "access": "PLC、HMI 与维护口按控制域星型接入",
        "scope": "焊装产线现场",
        "basis": "单产线、距离较短、优先简化现场排障",
        "tech": "标准工业以太网控制网络 + 受控维护口",
        "note": "这里定义的是现场控制域的总体接入结构，不描述设备具体安装位置"
      }
    ],
    "layerRecords": [
      {
        "object": "焊装产线现场设备网络",
        "mode": "二层",
        "structure": "接入",
        "scope": "单产线",
        "policy": "二层直通，维护口受控启用",
        "note": "结构简单，优先稳定性与可维护性"
      }
    ],
    "performanceRecords": [
      {
        "object": "PLC-01",
        "service": "控制",
        "delay": "毫秒级",
        "bandwidth": "百兆",
        "risk": "低",
        "note": "控制报文量小但对时延敏感"
      },
      {
        "object": "ENG-LAP-01",
        "service": "维护诊断",
        "delay": "普通",
        "bandwidth": "百兆",
        "risk": "中",
        "note": "维护流量不大，但不能影响控制链路稳定性"
      }
    ],
    "stabilityRecords": [
      {
        "object": "现场控制区",
        "risk": "误操作",
        "impact": "单产线",
        "control": "本地隔离",
        "maintain": "停机窗口",
        "note": "维护口默认关闭"
      },
      {
        "object": "接入交换机-01",
        "risk": "单点故障",
        "impact": "单产线",
        "control": "备件预留",
        "maintain": "快速更换",
        "note": "现场准备同型号备机"
      },
      {
        "object": "ENG-LAP-01",
        "risk": "误插办公终端或长期未断开",
        "impact": "单产线",
        "control": "授权窗口 + 端口启停 + 台账登记",
        "maintain": "维护结束立即复位",
        "note": "维护接入需有人值守并留痕"
      }
    ],
    "redundancyRecords": [
      {
        "object": "接入交换机-01",
        "type": "链路冗余",
        "structure": "单上联",
        "required": "否",
        "switch": "故障后人工快速更换",
        "note": "单产线场景不做冗余，采用快速更换策略"
      }
    ],
    "segRecords": [
      {
        "zone": "现场控制区",
        "type": "控制网段",
        "id": "VLAN 310 / 192.168.31.0/24",
        "mode": "固定地址为主",
        "usage": "PLC、HMI 与控制对象通信",
        "count": "12",
        "objectType": "PLC、HMI、控制对象",
        "capacityBasis": "按现场控制设备数量统计",
        "fixed": "PLC-01 / HMI-01",
        "gateway": "192.168.31.1",
        "gatewayNode": "接入交换机-01",
        "reserve": "20%",
        "expand": "按产线扩展预留",
        "note": "控制对象独立网段"
      },
      {
        "zone": "现场维护接入区",
        "type": "维护网段",
        "id": "VLAN 311 / 192.168.31.128/27",
        "mode": "动态+固定保留",
        "usage": "维护笔记本与受控维护口通信",
        "count": "8",
        "objectType": "维护终端、调试笔记本",
        "capacityBasis": "按维护窗口同时在线终端数量估算",
        "fixed": "ENG-LAP-01 / 审计终端",
        "gateway": "192.168.31.129",
        "gatewayNode": "接入交换机-01",
        "reserve": "20%",
        "expand": "按维护终端增长预留",
        "note": "默认关闭，仅在授权窗口启用"
      }
    ],
    "accessRecords": [
      {
        "object": "PLC-01",
        "type": "有线",
        "scope": "焊装产线现场",
        "limit": "低时延",
        "reason": "控制对象固定接入",
        "note": "百兆电口接入"
      },
      {
        "object": "ENG-LAP-01",
        "type": "有线",
        "scope": "焊装产线现场",
        "limit": "仅授权窗口接入",
        "reason": "调试与故障处理",
        "note": "维护口独立标识"
      }
    ],
    "techSelectionRecords": [
      {
        "name": "焊装产线控制主承载",
        "category": "有线承载技术",
        "technology": "标准工业以太网",
        "scopeType": "区域",
        "scopeTarget": "现场控制区",
        "scopeNote": "用于 PLC、HMI 与接入交换机之间的现场控制通信",
        "goal": "满足产线控制与线边操作的稳定通信需求",
        "reason": "单产线距离较短、对象固定、工业以太网成熟易维护",
        "alternative": "TSN",
        "alternativeReason": "当前控制节拍和对象规模尚不足以支撑更复杂体系",
        "constraint": "网络设计保持简单二层结构，工程设计中控制口与维护口需分离",
        "confirmStatus": "业主已确认",
        "note": "后续扩展可再评估更高确定性方案"
      },
      {
        "name": "焊装产线维护接入控制",
        "category": "边界访问技术",
        "technology": "工业防火墙",
        "scopeType": "场景",
        "scopeTarget": "维护笔记本接入",
        "scopeNote": "用于维护接入场景的受控开放",
        "goal": "满足现场维护接入受控和最小化影响",
        "reason": "维护终端不应直接长期接入控制网，需要受控授权",
        "alternative": "VPN",
        "alternativeReason": "该场景以本地维护为主，不依赖远程通道",
        "constraint": "维护口默认关闭，仅在授权窗口启用，并纳入台账管理",
        "confirmStatus": "方案建议",
        "note": "后续若引入远程维护再评估 VPN 或堡垒机"
      },
      {
        "name": "产线到车间汇聚上联承载",
        "category": "有线承载技术",
        "technology": "标准工业以太网",
        "scopeType": "通道",
        "scopeTarget": "现场控制区 → 车间监控区",
        "scopeNote": "用于现场控制域向上汇聚到车间监控或维护边界",
        "goal": "满足产线状态上送与维护边界受控接入",
        "reason": "现场控制域需要向上汇聚但不应直接暴露给更高层",
        "alternative": "光纤",
        "alternativeReason": "当前单产线距离较短，上联仍以以太网结构为主",
        "constraint": "上联口与维护口分离，现场控制区不得被上层直接无边界访问",
        "confirmStatus": "方案建议",
        "note": "可在车间级汇聚处设置受控边界节点"
      }
    ],
    "selectionRecords": [
      {
        "object": "接入交换机-01",
        "demand": "工业级 / 百兆接入 / 千兆上联",
        "capability": "工业防护 / DIN导轨 / VLAN",
        "result": "工业接入交换机",
        "reason": "满足现场安装与控制网络需求",
        "note": "支持端口隔离与风暴抑制"
      },
      {
        "object": "ENG-LAP-01",
        "demand": "端口隔离 / 标签标识 / 启停管理",
        "capability": "端口启停 / VLAN / 台账对应",
        "result": "受控维护口",
        "reason": "维护终端需与控制链路分开管理",
        "note": "维护口默认关闭，仅在授权窗口启用"
      }
    ],
    "deploymentRecords": [
      {
        "object": "接入交换机-01",
        "location": "焊装产线现场",
        "install": "DIN 导轨",
        "cabling": "网线支线",
        "requirement": "靠近控制柜",
        "note": "安装在中部控制柜"
      },
      {
        "object": "ENG-LAP-01",
        "location": "焊装产线现场",
        "install": "临时接入",
        "cabling": "维护跳线",
        "requirement": "仅在维护窗口使用",
        "note": "仅在维护窗口经审批后接入"
      },
      {
        "object": "ENG-LAP-01",
        "location": "焊装产线现场",
        "install": "控制柜面板或机柜内",
        "cabling": "短跳线 + 标签标识",
        "requirement": "与 PLC 正式控制口分离",
        "note": "建议单独挂牌并纳入点检"
      }
    ],
    "linkRecords": [
      {
        "source": "PLC-01",
        "target": "接入交换机-01",
        "scene": "PLC与HMI交互",
        "type": "电口",
        "role": "接入链路",
        "redundant": "否",
        "sourceLocation": "焊装产线现场",
        "targetLocation": "焊装产线现场",
        "medium": "百兆电口",
        "note": "PLC 主控制链路"
      },
      {
        "source": "HMI-01",
        "target": "接入交换机-01",
        "scene": "PLC与HMI交互",
        "type": "电口",
        "role": "接入链路",
        "redundant": "否",
        "sourceLocation": "焊装产线现场",
        "targetLocation": "焊装产线现场",
        "medium": "百兆电口",
        "note": "HMI 线边操作链路"
      },
      {
        "source": "ENG-LAP-01",
        "target": "接入交换机-01",
        "scene": "维护笔记本接入",
        "type": "电口",
        "role": "管理链路",
        "redundant": "否",
        "sourceLocation": "焊装产线现场",
        "targetLocation": "焊装产线现场",
        "medium": "百兆电口",
        "note": "维护窗口期间临时启用的授权链路"
      },
      {
        "source": "接入交换机-01",
        "target": "HMI-01",
        "scene": "PLC与HMI交互",
        "type": "电口",
        "role": "上联链路",
        "redundant": "否",
        "sourceLocation": "焊装产线现场",
        "targetLocation": "焊装车间",
        "medium": "千兆电口",
        "note": "现场控制域向车间级汇聚的上联链路"
      }
    ]
  }
};

# 成果输出专项差异审计

## app
- 项目背景与建设目标: builder=Y, prototype=Y
- 建设范围与业务概况: builder=Y, prototype=Y
- 关键对象与系统构成: builder=Y, prototype=Y
- 安全与实施约束: builder=Y, prototype=Y
- 项目判断与设计关注重点: builder=Y, prototype=Y
- 后续设计要求: builder=Y, prototype=Y
- 建议的下一步工作: builder=Y, prototype=Y

## design
- 设计输入与设计目标: builder=Y, prototype=Y
- 架构划分结果: builder=Y, prototype=Y
- 技术选择与网络设计结果: builder=Y, prototype=Y
- 工程设计结果: builder=Y, prototype=Y
- 设计结论与待确认事项: builder=Y, prototype=Y
- 交付建议: builder=Y, prototype=Y

## ip
- 输入基础: builder=Y, prototype=N
- 地址规划关系: builder=Y, prototype=N
- IP 规划表: builder=Y, prototype=Y
- 输出格式要求: builder=Y, prototype=Y
- 规划原则: builder=Y, prototype=Y

## 关键句式
- 本项目面向: builder=Y, prototype=Y
- 从项目边界看: builder=Y, prototype=Y
- 从当前调研结果看: builder=Y, prototype=Y
- 本项目的设计边界不仅来自业务需求: builder=Y, prototype=Y
- 综合当前信息: builder=Y, prototype=Y
- 本阶段的设计目的是先把业务对象: builder=Y, prototype=Y
- 架构划分结论: builder=Y, prototype=Y
- 网络设计不直接回答具体设备如何安装: builder=Y, prototype=Y
- 工程设计结论: builder=Y, prototype=Y
- 当前未识别需额外确认的关键约束项: builder=Y, prototype=Y
- 地址规划应体现区域隔离、网络层次和业务边界: builder=Y, prototype=Y

## 人工判断
- 当前四类成果的章节骨架、关键说明句式、主要字段来源已经基本对齐原型。
- `应用概要` 已从占位式摘要提升为原型式分章节成果，且已纳入项目、范围、业务、对象、安全、约束、判断、后续动作等核心信息。
- `设计概要` 已具备原型的六段结构，并已纳入架构划分、技术选择、网络设计、工程设计、结论与交付建议。
- `网络拓扑` 当前已具备结构化输入文本，但是否与原型最终提示词逐句一致，仍需后续继续压句式。
- `IP规划` 当前已具备规划输入、关系说明、表格、格式要求和规划原则；但与原型相比，仍偏向“结构化 Markdown 输出”，而不是完全等价的“给其他模型使用的长提示词风格”。
- 仍未完全一比一的部分，主要集中在：
  - 某些段落中的说明句长度与语气节奏
  - 个别字段在原型中的更细粒度展开（如网关节点、继承方案/推荐方案双轨表达）
  - `IP规划` 的提示型文本密度仍可继续提高

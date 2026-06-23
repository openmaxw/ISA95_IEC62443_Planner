import { readFileSync, writeFileSync } from 'node:fs';
const builder = readFileSync('./src/output/outputBuilders.js', 'utf8');
const proto = readFileSync('./prototype/工业网络规划与设计系统.html', 'utf8');

const sections = {
  app: ['项目背景与建设目标','建设范围与业务概况','关键对象与系统构成','安全与实施约束','项目判断与设计关注重点','后续设计要求','建议的下一步工作'],
  design: ['设计输入与设计目标','架构划分结果','技术选择与网络设计结果','工程设计结果','设计结论与待确认事项','交付建议'],
  ip: ['输入基础','地址规划关系','IP 规划表','输出格式要求','规划原则'],
};

let report = '# 成果输出专项差异审计\n\n';
for (const [name, items] of Object.entries(sections)) {
  report += `## ${name}\n`;
  for (const item of items) {
    const inBuilder = builder.includes(item);
    const inProto = proto.includes(item);
    report += `- ${item}: builder=${inBuilder ? 'Y' : 'N'}, prototype=${inProto ? 'Y' : 'N'}\n`;
  }
  report += '\n';
}

const keyPhrases = [
  '本项目面向',
  '从项目边界看',
  '从当前调研结果看',
  '本项目的设计边界不仅来自业务需求',
  '综合当前信息',
  '本阶段的设计目的是先把业务对象',
  '架构划分结论',
  '网络设计不直接回答具体设备如何安装',
  '工程设计结论',
  '当前未识别需额外确认的关键约束项',
  '地址规划应体现区域隔离、网络层次和业务边界',
];
report += '## 关键句式\n';
for (const phrase of keyPhrases) {
  report += `- ${phrase}: builder=${builder.includes(phrase) ? 'Y' : 'N'}, prototype=${proto.includes(phrase) ? 'Y' : 'N'}\n`;
}
writeFileSync('./docs/output-diff-audit.md', report);
console.log('wrote docs/output-diff-audit.md');

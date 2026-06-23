import { readFileSync } from 'node:fs';
const text = readFileSync('./src/output/outputBuilders.js', 'utf8');
const keys = [
  'secConsequenceRecords','secBaselineRecords','secKeyRecords','secLimitRecords',
  'project.owner','project.confirmStatus'
];
for (const key of keys) {
  console.log(`${key}: ${text.includes(key) ? 'USED' : 'MISS'}`);
}
